function validateResume() {
  const resumeTextArea = document.getElementById("resumeText");
  const skillsTextArea = document.getElementById("skills");
  const resultDiv = document.getElementById("result");

  const resumeText = resumeTextArea.value.trim().toLowerCase();
  const skillsText = skillsTextArea.value.trim().toLowerCase();

  if (!resumeText) {
    alert("Please paste resume content");
    return;
  }

  if (!skillsText) {
    alert("Please enter skills you are looking for");
    return;
  }

  const skills = skillsText
    .split(",")
    .map(skill => skill.trim())
    .filter(skill => skill.length > 0);

  let matchedSkills = [];
  let missingSkills = [];

  skills.forEach(skill => {
    if (resumeText.includes(skill)) {
      matchedSkills.push(skill);
    } else {
      missingSkills.push(skill);
    }
  });

  const score = Math.round(
    (matchedSkills.length / skills.length) * 100
  );  

  resultDiv.innerHTML = `
    <div class="alert alert-info">
      <p><strong>Score:</strong> ${score}%</p>
      <p><strong>Matched Skills:</strong> ${matchedSkills.join(", ") || "None"}</p>
      <p><strong>Missing Skills:</strong> ${missingSkills.join(", ") || "None"}</p>
    </div>
  `;
}
