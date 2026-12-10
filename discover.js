const domain = document.getElementById("domain");
const skill = document.getElementById("skill");

//skill according to domain
const skills={
    programming :[
        "C",
        "C++",
        "Java",
        "Python",
        "Javascript",
        "HTML",
        "CSS",
        "React",
        "Node.js",
    ],
    design:[
        "Graphic Design",
    ],

    communication:[
        "English Speaking",
    ],

    business:[
        "Marketing",
    ],

    music:[
        "singing",
    ],

}

//change skills when domain change
domain.addEventListener("change", function(){
    const selectedDomain = domain.Value;

    //clear previous options
    skill.innerHTML ="";
     if(selectedDomain ===""){
        skill.innerHTML='<option value="">Select Domain First</option>';

        skill.disabled = true;
        return;
     
     }

     //Get skills for Selected domain
    const selectedSkills = skills[selectedDomain];

    //Add default option
    skill.innerHTML = '<option value="">Select Skill</option>';

    //Add related skills
    selectedSkills.forEach(function(item){

        const option = document.createElement("option");

        option.value=item;
        option.textContent=item;

        skill.appendChild(option);

    });
    skill.disabled = false;

});