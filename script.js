function toggleDropdown() {
  document.getElementById("dropdownList").classList.toggle("hidden");
}

function selectOption(label, value) {
  document.getElementById("selectedFormat").innerText = label;
  document.getElementById("formatSelect").value = value;

  document.getElementById("dropdownList").classList.add("hidden");
}

function generateDocs() {
  const repo = document.getElementById("repoInput").value;
  const format = document.getElementById("formatSelect").value;

  if (!repo) {
    alert("Please enter a GitHub repository URL");
    return;
  }

  document.getElementById("loading").classList.remove("hidden");
  document.getElementById("result").classList.add("hidden");

  setTimeout(() => {
    document.getElementById("loading").classList.add("hidden");
    document.getElementById("result").classList.remove("hidden");

    document.getElementById("fileName").innerText =
      "File generated: documentation." + format;
  }, 2000);
}