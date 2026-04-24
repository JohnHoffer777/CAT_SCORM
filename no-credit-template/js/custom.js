SCORM_Initialize();

function popShow() {
  document.getElementById("overlay").style.display = "block";
  document.getElementById("popup").style.display = "block";
}

function popNo() {
  document.getElementById("overlay").style.display = "none";
  document.getElementById("popup").style.display = "none";
}

function popYes() {
  SCORM_ResetStatus();
  SCORM_CallLMSSetValue("cmi.core.exit", "suspend");
  SCORM_Finish();
  window.top.close();
  window.open("js/goodbye.html", "_self");
  document.getElementById("overlay").style.display = "none";
  document.getElementById("popup").style.display = "none";
}
