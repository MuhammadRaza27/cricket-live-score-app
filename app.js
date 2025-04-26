function search() {
  document.getElementById("result").innerHTML = ""; // Pehle result ko empty karo

  axios.get('https://api.cricapi.com/v1/currentMatches?apikey=3e75971c-7c41-462f-98c8-3e3217353b41')
    .then(res => {
      const matches = res.data.data;

      matches.forEach(match => {
        const h3 = document.createElement("h3");
        h3.innerText = match.name;
        document.getElementById("result").appendChild(h3);

        const status = document.createElement("p");
        status.innerText = match.status;
        document.getElementById("result").appendChild(status);

        if (match.score) {
          match.score.forEach(score => {
            const p = document.createElement("p");
            p.innerText = `${score.inning}: ${score.runs}/${score.wickets} (${score.overs})`;
            document.getElementById("result").appendChild(p);
          });
        } else {
          const noScore = document.createElement("p");
          noScore.innerText = "No Score Available";
          document.getElementById("result").appendChild(noScore);
        }
      });
    })
    .catch(() => {
      document.getElementById("result").innerText = "Something went wrong!";
    });
}



// function search() {
//   const API_KEY = "3e75971c-7c41-462f-98c8-3e3217353b41";

//   axios.get(`https://api.cricapi.com/v1/currentMatches?apikey=${API_KEY}&offset=0`)
//     .then(function (response) {
//       const data = response.data;
//       const tbody = document.getElementById("score-body");
//       tbody.innerHTML = ""; // Clear old data

//       // if (!data || !data.data || data.data.length === 0) {
//       //   tbody.innerHTML = "<tr><td colspan='3'>No live matches found</td></tr>";
//       //   return;
//       // }

//       data.data.forEach(match => {
//         const tr = document.createElement("tr");

//         const tdMatch = document.createElement("td");
//         tdMatch.textContent = match.name;

//         const tdStatus = document.createElement("td");
//         tdStatus.textContent = match.status;

//         const tdScore = document.createElement("td");
//         tdScore.innerHTML = match.score && match.score.length > 0
//           ? match.score.map(s => `${s.inning}: ${s.runs}/${s.wickets} (${s.overs} ov)`).join("<br>")
//           : "N/A";

//         tr.appendChild(tdMatch);
//         tr.appendChild(tdStatus);
//         tr.appendChild(tdScore);

//         tbody.appendChild(tr);
//       });
//     })
//     .catch(function (error) {
//       console.error(error);
//       document.getElementById("score-body").innerHTML = "<tr><td colspan='3'>Something went wrong!</td></tr>";
//     });
// }
// // 