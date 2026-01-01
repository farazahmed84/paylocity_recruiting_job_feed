jQuery('input#dates').daterangepicker({
      autoUpdateInput: false,
      locale: {
          cancelLabel: 'Clear'
      }
  });

function compareStrings(a, b) 
{
  a = a.toLowerCase();
  b = b.toLowerCase();

  return (a < b) ? -1 : (a > b) ? 1 : 0;
}

jQuery("#searchbar").select2({
          placeholder: "Select Job",
          allowClear: true
      });

jQuery('input[name="dates"]').on('apply.daterangepicker', function(ev, picker) {
      jQuery(this).val(picker.startDate.format('MM/DD/YYYY') + ' - ' + picker.endDate.format('MM/DD/YYYY'));

search_job();      
  });

  jQuery('input[name="dates"]').on('cancel.daterangepicker', function(ev, picker) {
      jQuery(this).val('');
  search_job();
  });

jQuery("span#jobshort").click(function(event) {
    event.preventDefault()
     jQuery("span#jobshort").addClass("shortactive");
     jQuery("span#locaations").removeClass("shortactive");
     jQuery("span#dateshort").removeClass("shortactive");
   
    if(jQuery('span#jobshort').attr('data-id')==1)
    {
     
       jQuery("span#jobshort i.fas").addClass("fa-chevron-up");
     jQuery("span#jobshort i.fas").removeClass("fa-chevron-down");
     jQuery('span#jobshort').attr('data-id',0)
        const res = data.sort((e1, e2) =>
  e1.name.toLowerCase().localeCompare(e2.name.toLowerCase())
  );

    }
    else
    {
      
       jQuery("span#jobshort i.fas").addClass("fa-chevron-down");
     jQuery("span#jobshort i.fas").removeClass("fa-chevron-up");
         jQuery('span#jobshort').attr('data-id',1)
         data = data.reverse();

    }
             search_job()
});

jQuery("span#locaations").click(function(event) {
    event.preventDefault()

     jQuery("span#locaations").addClass("shortactive");
    jQuery("span#jobshort").removeClass("shortactive");
     jQuery("span#dateshort").removeClass("shortactive");
 
    if(jQuery('span#locaations').attr('data-id')==1)
    {
           
  jQuery("span#locaations i.fas").addClass("fa-chevron-up");
     jQuery("span#locaations i.fas").removeClass("fa-chevron-down");
    

        jQuery('span#locaations').attr('data-id',0)
         const res1 = data.sort((e1, e2) =>
  e1.city.toLowerCase().localeCompare(e2.city.toLowerCase())
  );


    }
    else
    {
         jQuery('span#locaations').attr('data-id',1)
         data = data.reverse();
       jQuery("span#locaations i.fas").addClass("fa-chevron-down");
     jQuery("span#locaations i.fas").removeClass("fa-chevron-up");
     
    }
        search_job()
});


jQuery("span#dateshort").click(function(event) {
    event.preventDefault()

     jQuery("span#dateshort").addClass("shortactive");
     jQuery("span#locaations").removeClass("shortactive");
     jQuery("span#jobshort").removeClass("shortactive");
     

  if(jQuery('span#dateshort').attr('data-id')==1)
    {
     

  jQuery("span#dateshort i.fas").addClass("fa-chevron-up");
     jQuery("span#dateshort i.fas").removeClass("fa-chevron-down");
  
      jQuery('span#dateshort').attr('data-id',0)
        data.sort(function (a, b) 
  {
     var key1 = a.publishedDate;
     var key2 = b.publishedDate;
    if (key1 < key2) {
        return -1;
    } else if (key1 == key2) {
        return 0;
    } else {
        return 1;
    }
});
    }
    else
    {
       jQuery('span#dateshort').attr('data-id',1)
    
       jQuery("span#dateshort i.fas").addClass("fa-chevron-down");
     jQuery("span#dateshort i.fas").removeClass("fa-chevron-up");
   
               data.sort(function (a, b) 
  {
     var key1 = a.publishedDate;
     var key2 = b.publishedDate;
    if (key1 > key2) {
        return -1;
    } else if (key1 == key2) {
        return 0;
    } else {
        return 1;
    }
});
    }
  
          search_job();
});
 locations.sort(function(a, b) {
   return compareStrings(a, b);
 })
jQuery.each(locations, function (key, val) {
  
      jQuery('select#loctionhbar').append('<option value="'+val+'">'+val+'</option>')
    });

jQuery.each(title_list, function (key, val) {
  
      jQuery('select#searchbar').append('<option value="'+val+'">'+val+'</option>')
    });

jQuery('span#dateshort').click()

function search_job() 
{

let dates = document.getElementById('dates').value
if(dates!='')
{
  myDates = dates.split("-");  
  date1 = myDates[0].split("/");
  date2 = myDates[1].split("/");


 var fromTime = new Date(date1[2], date1[0] - 1, date1[1]);
  fromTime  = fromTime.getTime();

 var toTime = new Date(date2[2], date2[0] - 1, date2[1]);
  toTime  = toTime.getTime();

}
  let input = document.getElementById('searchbar').value
  input = input.toLowerCase();

  let select = document.getElementById('loctionhbar').value
  select = select.toLowerCase();

  let x = document.querySelector('#list-holder');
  x.innerHTML = ""

  for (i = 0; i < data.length; i++) 
  {
    let obj = data[i];
   
const city_state = select.split(",");
      let cityname = city_state[0];
      let statename = city_state[1];

if (obj.state.toLowerCase().includes(statename)) {
      const elem = document.createElement("li")
      elem.innerHTML = `${obj.name} - ${obj.state}`
      x.appendChild(elem)
    }

if(input!='' && (select=='' || select=='all location') && dates=='')
{
  if (obj.name.toLowerCase().includes(input)) 
  {
  const elem = document.createElement("a")
  jQuery("#list-holder").append('<a href="'+obj.job_url+'" target="_blank" class="list-group-item strip-side-borders"><div class="job-info"><h4>'+obj.name+'</h4><ul class="listing-details"><li>'+obj.city+', '+obj.state+', USA</li><li>'+obj.newDate+'</li></ul></div></a>');
  }
}
else if(input=='' && (select!='' || select!='all location') && dates=='')
{
  if (obj.city.toLowerCase().includes(cityname) || obj.state.toLowerCase().includes(statename)) 
        {
         const elem = document.createElement("a")
         jQuery("#list-holder").append('<a href="'+obj.job_url+'" target="_blank" class="list-group-item strip-side-borders"><div class="job-info"><h4>'+obj.name+'</h4><ul class="listing-details"><li>'+obj.city+', '+obj.state+', USA</li><li>'+obj.newDate+'</li></ul></div></a>');
    }
}
else if(input=='' && (select=='' || select=='all location') && dates!='')
{
   date = new Date(obj['newDate']);
   if (date.getTime() >= fromTime && date.getTime() <= toTime) 
  {
  jQuery("#list-holder").append('<a href="'+obj.job_url+'" target="_blank" class="list-group-item strip-side-borders"><div class="job-info"><h4>'+obj.name+'</h4><ul class="listing-details"><li>'+obj.city+', '+obj.state+', USA</li><li>'+obj.newDate+'</li></ul></div></a>');
  }

}
else if(input!='' && (select!='' || select!='all location') && dates=='')
{

  if ((obj.city.toLowerCase().includes(cityname) || obj.state.toLowerCase().includes(statename)) && obj.name.toLowerCase().includes(input)) 
  {
  const elem = document.createElement("a")
  jQuery("#list-holder").append('<a href="'+obj.job_url+'" target="_blank" class="list-group-item strip-side-borders"><div class="job-info"><h4>'+obj.name+'</h4><ul class="listing-details"><li>'+obj.city+', '+obj.state+', USA</li><li>'+obj.newDate+'</li></ul></div></a>');
  }
}
else if(input!='' && (select=='' || select=='all location') && dates!='')
{
     date = new Date(obj['newDate']);

  if ((date.getTime() >= fromTime && date.getTime() <= toTime) && obj.name.toLowerCase().includes(input)) 
  {
   
  const elem = document.createElement("a")
  jQuery("#list-holder").append('<a href="'+obj.job_url+'" target="_blank" class="list-group-item strip-side-borders"><div class="job-info"><h4>'+obj.name+'</h4><ul class="listing-details"><li>'+obj.city+', '+obj.state+', USA</li><li>'+obj.newDate+'</li></ul></div></a>');
  } 
}
else if(input=='' && (select!='' || select!='all location') && dates!='')
{
     date = new Date(obj['newDate']);

  if ((date.getTime() >= fromTime && date.getTime() <= toTime) && (obj.city.toLowerCase().includes(cityname) || obj.state.toLowerCase().includes(statename))) 
  {
   
  const elem = document.createElement("a")
  jQuery("#list-holder").append('<a href="'+obj.job_url+'" target="_blank" class="list-group-item strip-side-borders"><div class="job-info"><h4>'+obj.name+'</h4><ul class="listing-details"><li>'+obj.city+', '+obj.state+', USA</li><li>'+obj.newDate+'</li></ul></div></a>');
  } 
}

else if(input!='' && (select!='' || select!='all location') && dates!='')
{
     date = new Date(obj['newDate']);

  if ((date.getTime() >= fromTime && date.getTime() <= toTime) && (obj.city.toLowerCase().includes(cityname) || obj.state.toLowerCase().includes(statename)) && obj.name.toLowerCase().includes(input)) 
  {
   
  const elem = document.createElement("a")
  jQuery("#list-holder").append('<a href="'+obj.job_url+'" target="_blank" class="list-group-item strip-side-borders"><div class="job-info"><h4>'+obj.name+'</h4><ul class="listing-details"><li>'+obj.city+', '+obj.state+', USA</li><li>'+obj.newDate+'</li></ul></div></a>');
  } 
}

else
{
      let cityname = '';
      let statename = '';
      let input = '';    

      if ((obj.city.toLowerCase().includes(cityname) || obj.state.toLowerCase().includes(statename)) && obj.name.toLowerCase().includes(input)) 
      {
      const elem = document.createElement("a")
        jQuery("#list-holder").append('<a href="'+obj.job_url+'" target="_blank" class="list-group-item strip-side-borders"><div class="job-info"><h4>'+obj.name+'</h4><ul class="listing-details"><li>'+obj.city+', '+obj.state+', USA</li><li>'+obj.newDate+'</li></ul></div></a>');
      } 

}

  }
}