
function element_Create (Dictionary) {
  
 
  
  const page_data = document.querySelector("paige_Boarder");
 
  
  if (Dictionary[0] == "title"){
    const div = document.createElement('h1');
    div.textContent = Dictionary[1];

    page_data.appendChild(div)
    

    
  }

  if (Dictionary[0] == "date"){
    element_Create_date(Dictionary);

  }

  if (Dictionary[0] == "description"){
    
    const div = document.createElement('p');
    div.textContent = Dictionary[1];

    page_data.appendChild(div)
  }

  if ((Dictionary[0] == "url" || Dictionary[0] == "demo" || Dictionary[0] == "anonymisation") && Dictionary[1]){
    const link = document.createElement('a');
    link.className = 'project_link';
    link.textContent = Dictionary[0] == "anonymisation" ? 'View anonymisation project'
      : Dictionary[0] == "url" ? (/MCP_iCUBE_stage$/.test(Dictionary[1]) ? 'View MCP project' : 'View project')
      : /\.mp4$/.test(Dictionary[1]) ? 'Watch the demo' : 'Play the demo';
    link.href = Dictionary[1];
    link.target = '_blank';
    link.rel = 'noopener';
    const row = document.createElement('p');
    row.style.textAlign = 'center';
    row.appendChild(link);
    page_data.appendChild(row);
  }

  if (Dictionary[0] == "language" ){
    element_Create_language(Dictionary);
  };
 
  
  if (Dictionary[0] == "gmail"){
    
     element_Create_gmail (Dictionary) 
  };

  if (Dictionary[0] == "phone_number"){
    
     element_Create_tel (Dictionary) 
  };

  if (Dictionary[0] == "my_cv"){
    
     element_Create_cv () 
  };

  if (Dictionary[0] == "description_mor"){
    element_Create_description(Dictionary);
  };

  if (Dictionary[0] == "href_clic_but"){
    element_Create_bloc_hetf(Dictionary);
  };

  if (Dictionary[0] == "under_block"){
    element_Create_under_block(Dictionary);
  };
}