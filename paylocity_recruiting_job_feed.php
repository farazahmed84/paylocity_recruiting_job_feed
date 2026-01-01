<?php
/**
 *  */
/*
Plugin Name: Paylocity Recruiting Job Feed
Description: This is Job Feed plugin
Version: 1.0.0
Requires at least: 5.0
Requires PHP: 5.2
Author: Faraz Ahmed
Author URI: https://farazthewebguy.com

https://recruiting.paylocity.com/recruiting/v2/api/feed/jobs/FEED_ID
*/
ini_set('max_execution_time', '0'); // for infinite time of execution 

add_action('admin_menu', 'custom_menu');
add_shortcode( 'paylocity_job_feed', 'job_feed_the_shortcode_func' );


function wpdocs_theme_name_scripts() {
  wp_enqueue_style( 'job_feed', plugin_dir_url( __FILE__ ).'asst/css/style.css' );
 wp_enqueue_style( 'font_awsome', plugin_dir_url( __FILE__ ).'asst/css/all.min.css' );
 wp_enqueue_script( 'custom-js', plugin_dir_url( __FILE__ ). 'asst/js/script.js', array(), '1.0.0', true );

}
add_action( 'wp_enqueue_scripts', 'wpdocs_theme_name_scripts' );

function custom_menu() { 
  add_menu_page( 
      'Job Feed', 
      'Job Feed', 
      'edit_posts', 
      'job_feed', 
      'page_callback_function', 
      'dashicons-media-spreadsheet' 
     );
}


function page_callback_function()
{ 
  if(isset($_POST['fetch_url']) && !empty($_POST['fetch_url']))
  {
      $fetch_url =  $_POST['fetch_url'];
      update_option('fetch_url',$fetch_url);
  }

  ?>
<div>
<h1>Job Feed</h1>
<form method="post" class="fetch_form">
<table >
  <tr>
    <td><label>URL : </label></td>
    <td><input type="text" name="fetch_url" value="<?php echo get_option( 'fetch_url' ); ?>" class="fetch_url"></td>
    <td><input type="submit" name="save" value="save" class="save_button"></td>
  </tr>
  <tr>
    
  </tr>
</table>
</form>
<div>
  <h2>Shortcode</h2>
  <span style="font-size: 15px;">[paylocity_job_feed]</span>
</div>
</div>   

<?php
}

function job_feed_the_shortcode_func()
{
  $fetch_url = get_option( 'fetch_url' );

?>
<script type="text/javascript" src="<?php echo plugin_dir_url( __FILE__ ); ?>asst/js/moment.min.js"></script>
<script type="text/javascript" src="<?php echo plugin_dir_url( __FILE__ ); ?>asst/js/daterangepicker.min.js"></script>
  <link href="https://cdnjs.cloudflare.com/ajax/libs/select2/4.0.6-rc.0/css/select2.min.css" rel="stylesheet" />
   <script src="https://cdnjs.cloudflare.com/ajax/libs/select2/4.0.6-rc.0/js/select2.min.js"></script>

<?php
 $ch = curl_init();
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_URL,$fetch_url);
$result=curl_exec($ch);
curl_close($ch);
global $wp;
  $current_url = home_url( add_query_arg( array(), $wp->request ) );
$all_jobs = json_decode($result, true);
$List_of_jobs = $all_jobs['jobs'];
$job_count = count($List_of_jobs);
$html = '';
$html .= '<script type="text/javascript" href="'.plugin_dir_url( __FILE__ ).'asst/js/jquery.min.js"></script>';
$html .= '<link rel="stylesheet" type="text/css" href="'.plugin_dir_url( __FILE__ ).'/asst/css/daterangepicker.css" />';
$html .= '<div class="list-group job-listings text-left">';
$html .= '<h3 class="main_tilte">View All Current Job Listings</h3>';
$html .= '<div class="wrapper">';
$html .= '<div class="search-input">';
$html .= '<a href="" target="_blank" hidden></a>';
//$html .= '<input type="text" id="searchbar" onkeyup="search_job()" placeholder="Type to search..">';
$html .= '<select id="searchbar" onchange="search_job()" name="searchbar"><option value="">Search</option></select>';
$html .= '<select id="loctionhbar" onchange="search_job()" name="loctionhbar"><option value="">All Locations</option></select>';
$html .= '<input type="text" name="dates" id="dates" placeholder="Select dates"  />';
$html .= '</div>';
$html .= '</div>';
$html .= '<p>Below is a list of the current openings with our company. Click on the job title to learn more about the opening.</p>';
$html .= '<div class="row job-listing-job-header">
                <span class="noselect" id="jobshort"   data-id="1"> <span>Job <i class="fas fa-chevron-down"></i></span></span>,
                <span class="noselect" id="dateshort"  data-id="0" ><span>Post Date <i class="fas fa-chevron-down"></i></span></span>,
                <span class="noselect" id="locaations" data-id="1" ><span>Location <i class="fas fa-chevron-down"></i></span></span></div>';
$html .= '<div id="list-holder">';

$List_of_jobs_titles = array();
$jobs_titles_array = array();
$locations = array();
$dates = array();
foreach ($List_of_jobs as $key => $value) 
{
 $job_url = $value['displayUrl'];
 $title = $value['title'];
 $companyName = $value['companyName'];
 $jobTypes = $value['jobTypes'];
 $name = $value['jobLocation']['name'];
 $city = $value['jobLocation']['city'] ?: 'N/A';
 $state = $value['jobLocation']['state'] ?: 'N/A';
 $publishedDate = $value['publishedDate'];
 $newDate = date("d-M-Y", strtotime($publishedDate));  
 
  $html .= '<a href="'.$job_url.'" target="_blank" class="list-group-item strip-side-borders">';
  $html .= '<div class="job-info">';
  $html .= '<h4>'.$title.'</h4>';
  $html .= '<ul class="listing-details">';
  $html .= '<li>'.$city.', '.$state.', USA</li><li>'.$newDate.'</li>';
  $html .= '</ul>';
  $html .= '</div>';
  $html .= '</a>';
  $new = array('job_url'=>$job_url,'companyName'=>$companyName,'name'=>$title,'city'=>$city,'state'=>$state,'newDate'=>$newDate,'jobTypes'=>$jobTypes,'publishedDate'=>$publishedDate);
 array_push($List_of_jobs_titles,$new);
 array_push($jobs_titles_array,$title);

 $new_location = $city.', '.$state;
 if(!empty($city))
 {
 array_push($locations,$new_location);   
 }
 if(!empty($newDate))
 {
 array_push($dates,$newDate);   
 }
 $dates = array_unique($dates);
 $locations = array_unique($locations);
sort($jobs_titles_array);
 $List_of_jobs_titles_list = array_unique($jobs_titles_array);

}


$html .= '</div>';
$html .= '<script type="text/javascript"> let title_list = '.json_encode($List_of_jobs_titles_list).'; let data = '.json_encode($List_of_jobs_titles).'; let locations = '.json_encode($locations).'; let dates = '.json_encode($dates).'; </script>';
$html .= '</div>';
 return $html;
}
 
