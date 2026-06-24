import { Suspense, useState, lazy } from 'react';
import './App.css';
import TabDemo from "./components/tabs_reusable_component/tabDemo"
import TypingRaceComponent from "./components/typing_race_game/index";
import OktasGridDemo from "./components/oktas_grid_demo/index";
import DrawCircles from "./components/drawCircle/index"
import GenerateGrid from "./components/generateGrid";
import StopWatch from "./components/stopWatch"
import StopWatch1 from "./components/stopWatch1";
import NestedCompoenent from "./components/nested_components/index"
import DrawCircles_1 from "./components/drawCircle_latest"
import { Select } from "./components/dropdown"
import ModalStackExample from "./components/Modals/example"
import ModalProvider from "./components/Modals/ModalContext"
import StarFeedback from "./components/starFeedback/index"

const options = [{
  label: "orange 1",
  value: 'option1'
}, {
  label: "pink 2",
  value: 'option2'
}, {
  label: "red 3",
  value: 'option3'
}, {
  label: "test 4",
  value: 'option4'
}, {
  label: "testy 5",
  value: 'option5'
}, {
  label: "temp 6",
  value: 'option6'
}, {
  label: "option 7",
  value: 'option7'
}, {
  label: "option 8",
  value: 'option8'
}, {
  label: "option 9",
  value: 'option9'
}, {
  label: "option 10",
  value: 'option10'
}, {
  label: "option 11",
  value: 'option11'
}, {
  label: "option 12",
  value: 'option12'
}, {
  label: "option 13",
  value: 'option13'
}
]
function App() {
  
  return (<StarFeedback />)
}

export default App
