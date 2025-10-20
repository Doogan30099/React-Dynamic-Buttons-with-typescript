import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import ButtonExercise from "./components/ButtonExercise";
import { Container } from "react-bootstrap";




function App() {
  const handleClick = () => { 
    console.log("Button Clicked")
  };


   
  return (
    <Container>
      <h1>Dynamic Buttons</h1>
      <ButtonExercise size="small" onclick={handleClick}>
        Small Button
      </ButtonExercise>
      <ButtonExercise size="medium" onclick={handleClick}>
        Medium Button
      </ButtonExercise>
      <ButtonExercise size="large" onclick={handleClick}>
        Large Button
      </ButtonExercise>
      <br />
      <ButtonExercise size="large" onclick={handleClick}>
        <span role="img" aria-label="star">
          ⭐
        </span>{" "}
      </ButtonExercise>
    </Container>
  );
}

export default App;
