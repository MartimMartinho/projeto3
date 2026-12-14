   const dia = 5;
      let nomeDia;
   
switch (dia) {
   case 1:
      nomeDia= "Segunda-Feira";
      break;
   case 2:
      nomeDia= "Terça-Feira";
	  break;
   case 3:
      nomeDia= "Quarta-Feira";
      break;
   case 4:
      nomeDia= "Quinta-Feira";
      break;
   case 5:
      nomeDia= "Sexta-Feira";
	  break;
   case 6:
      nomeDia= "Sábado";
      break;
   case 7:
      nomeDia= "Domingo";
      break;
   default:
      nomeDia = "Dia Invalido"
      break;
}
let tipoDia = (dia >= 1 && dia <= 5) ? "Dia útil" : (dia >= 6 && dia <= 7) ? "Fim de semana" : "Número inválido";
document.write(nomeDia + "<br>" + tipoDia);