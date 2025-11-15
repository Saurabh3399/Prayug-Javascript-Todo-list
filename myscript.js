function addTask(gig){
    console.log(gig);

    // div tag (replaced the span)
    const taskContainer = document.createElement('div');
    // Added styling for the div container
    taskContainer.style.backgroundColor = 'lightblue';
    taskContainer.style.width = '30%';
    taskContainer.style.padding = '10px 20px'; // Added padding for better look
    taskContainer.style.margin = '5px 0'; // Added margin for spacing between tasks
    taskContainer.style.display = 'flex'; // Use flexbox for alignment
    taskContainer.style.alignItems = 'center'; // Vertically centers items

    const txt = document.createTextNode(gig + '       ');

    // checkbox
    const checkbox = document.createElement('input')
    checkbox.type = 'checkbox';
    checkbox.style.marginRight = '10px'; // Add some space to the right of the checkbox

    let delbtn = document.createElement('button')
    let delTxt = document.createTextNode('x')
    
    // Append the text node to the button element
    delbtn.appendChild(delTxt);

    // Style the button element
    delbtn.style.backgroundColor = 'red';
    delbtn.style.color = 'white';
    delbtn.style.border = 'none';
    delbtn.style.borderRadius = '5px';
    delbtn.style.cursor = 'pointer';
    delbtn.style.marginLeft = 'auto'; // Pushes the button to the right end

    // Add functionality to delete the task when clicked
    delbtn.onclick = function() {
        taskContainer.remove();
    };

    // Append elements to the div container
    taskContainer.appendChild(checkbox);
    taskContainer.appendChild(txt);
    taskContainer.appendChild(delbtn); // Append the actual button element

    const div = document.getElementById('mydiv');
    div.appendChild(taskContainer);
    // Removed the extra <br> as the div naturally creates a new line
}






console.log(window.document.getElementById("header"))