import { useState } from "react";
import "./App.css";

function Mensagem({ nome }) {
  return <h2>Bem-vindo ao meu site, {nome}!</h2>;
}


function Contador() {
  const [contador, setContador] = useState(0);

  return (
    <div style={{ margin: "20px" }}>
      <h3>Contador: {contador}</h3>
      <button
        onClick={() => setContador(contador + 1)}
        style={{ backgroundColor: "purple", color: "white", marginRight: "5px" }}
      >
        Aumentar
      </button>
      <button
        onClick={() => setContador(contador - 1)}
        style={{ backgroundColor: "pink", color: "white", marginRight: "5px" }}
      >
        Diminuir
      </button>
      <button
        onClick={() => setContador(0)}
        style={{ backgroundColor: "purple", color: "white" }}
      >
        Zerar
      </button>
    </div>
  );
}


function calcularNovoSalario(salario, aumento) {
  return salario + aumento;
}


function calcularMedia(nota1, nota2) {
  return (nota1 + nota2) / 2;
}


function calcularAreaRetangulo(base, altura) {
  return base * altura;
}


function somar(a, b) {
  return a + b;
}


function subtrair(a, b) {
  return a - b;
}


function multiplicar(a, b) {
  return a * b;
}


function App() {
  const nome = "Pri";
  const novoSalario = calcularNovoSalario(2500, 500);
  const media = calcularMedia(8, 9);
  const area = calcularAreaRetangulo(5, 10);
  const soma = somar(4, 6);
  const diferenca = subtrair(10, 3);
  const produto = multiplicar(7, 8);

  return (
    <div style={{ textAlign: "center", fontFamily: "sans-serif" }}>
      <h1>Resoluções - React</h1>

    
      <Mensagem nome={nome} />

      
      <Contador />

      
      <h3>Novo salário: R$ {novoSalario}</h3>

     
      <h3>Média do aluno: {media}</h3>

      
      <h3>Área do retângulo: {area}</h3>

 
      <h3>Soma: {soma}</h3>


      <h3>Subtração: {diferenca}</h3>

      <h3>Multiplicação: {produto}</h3>
    </div>
  );
}

export default App;