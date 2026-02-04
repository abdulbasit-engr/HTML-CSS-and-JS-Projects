let userName = "AbdulBasit     ";

String.prototype.trueLength = function () {
  console.log(`${this}`);
  console.log(`True lengrh is :${this.trim().length}`);
};
userName.trueLength();
"abdul".trueLength();
"basit".trueLength();
"qari".trueLength();
