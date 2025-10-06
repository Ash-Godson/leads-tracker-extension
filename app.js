let myLeads = [];

const inputEl = document.getElementById("input-el");

const inputBtn = document.getElementById("input-btn");

const ulEl = document.getElementById("ul-el");

const deleteBtn = document.getElementById("delete-btn");

const leadsFromLocalStorage = JSON.parse(localStorage.getItem("myLeads"));

const tabBtn = document.getElementById("tab-btn");


// save leads function

function saveLead() {

    let url = inputEl.value.trim();

    if(!url.startsWith("http://") && !url.startsWith("https://")){
        url = "https://" + url;
    }
    myLeads.push(url);
    // ulEl.innerHTML += "<li>" + inputEl.value + "</li>";
    inputEl.value = "";

    localStorage.setItem("myLeads", JSON.stringify(myLeads));
    renderLeads(myLeads);
    
}

// Push to the myLeads Array

inputBtn.addEventListener("click", saveLead);


// Fetching the intial leads from local storage

if(leadsFromLocalStorage){
    myLeads = leadsFromLocalStorage;
    renderLeads(myLeads);
}

// Render the leads on the webpage

function renderLeads(leads) {
    let listItems = "";

    for(let i = 0; i < leads.length; i++){
        // listItems += "<li><a target = '_blank' href = '" + leads[i] + "'>" + leads[i] + "</a></li>";
        // console.log(listItems);

        listItems += `
        <li>
          <a target = '_blank' href = '${leads[i]}'>
           ${leads[i]}
           </a>
        </li>`;
    }

    ulEl.innerHTML = listItems;
}

// Save the current tab url

tabBtn.addEventListener("click", function () {
    chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
        myLeads.push(tabs[0].url);
        localStorage.setItem("myLeads", JSON.stringify(myLeads));
        renderLeads(myLeads);
      });
})

// Delete all leads

deleteBtn.addEventListener("dblclick", function() {
    localStorage.clear();
    myLeads = [];
    renderLeads(myLeads);
})


