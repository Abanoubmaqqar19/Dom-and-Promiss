// First task 

 
 function generateCourseInfo(courseObj) {
      const defaultCourse = {
        courseName: "Default Course",
        organization: "Unknown Org",
        courseDuration: "Unknown Duration",
        courseOwner: "Unknown Instructor"
      };

      const course = Object.assign({}, defaultCourse, courseObj);

      const courseInfoDiv = document.getElementById("courseInfo");
      courseInfoDiv.innerHTML = `
        <h4>${course.courseName}</h4>
        <p><strong>Organization:</strong> ${course.organization}</p>
        <p><strong>Duration:</strong> ${course.courseDuration}</p>
        <p><strong>Instructor:</strong> ${course.courseOwner}</p>
      `;
    }
     generateCourseInfo({
      courseName: "ReactJS",
      organization: "ITI",
      courseDuration: "1 month",
      courseOwner: "Eng. Aya"
    });


// function gtAllData() {
//   fetch('https://jsonplaceholder.typicode.com/users')
//     .then(response => response.json())
//     .then(data => {
//       console.log(data); 
//     })
//     .catch(error => {
//       console.error("Error fetching data: ", error);
//     });
// }

// gtAllData();


async function getAllData() {
    try {
      let response = await fetch('https://jsonplaceholder.typicode.com/users');
      let data = await response.json();
      console.log(data);

      let container = document.getElementById("btnsContainer");
      let infoBox = document.getElementById("userInfo");
      container.innerHTML = "";

      data.forEach((user, index) => {
        let div = document.createElement("div");
        div.className = "btns";

        let btn = document.createElement("button");
        btn.className = "btn btn-primary p-1";
        btn.textContent = user.name;

        // Add click event to each button
        btn.addEventListener("click", () => {
          infoBox.classList.remove("d-none");
          infoBox.innerHTML = `
           <h5>
            ${user.name}
            <span class="badge bg-secondary ms-2">ID: ${user.id}</span>
           </h5>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>Phone:</strong> ${user.phone}</p>
            <p><strong>Company:</strong> ${user.company.name}</p>
            <p><strong>Website:</strong> <a href="http://${user.website}" target="_blank">${user.website}</a></p>
          `;
        });

        div.appendChild(btn);
        container.appendChild(div);
      });

    } catch (error) {
      console.error("Error fetching data: ", error);
    }
  }

  getAllData();
  









