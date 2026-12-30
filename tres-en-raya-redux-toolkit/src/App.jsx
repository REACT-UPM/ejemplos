import './App.css';
import Header from './Header';
import Board from './Board';
import Reset from './Reset';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchGame, playPosition, reset } from './redux/gameSlice';

function App() {
  const { turn, moves, values } = useSelector((state) => state.game);
  const dispatch = useDispatch();

  useEffect(() => {
    // Update the document title using the browser API
    document.title = `Turn of ${turn}`;
  }, [turn]);

  useEffect(() => {
    dispatch(fetchGame());
  }, [dispatch]);

  function appClick(rowNumber, columnNumber){
    dispatch(playPosition({ row: rowNumber, column: columnNumber }));
  }

  function resetClick(){
    dispatch(reset());
  }

  let text = "Turn of " + turn;
  return (
    <div className='App'>
      <h2>Tic Tac Toe</h2>
      <Header text={text}/>
      <Board values={values} appClick={appClick}/>
      <h3>Número de movimientos: {moves}</h3>
      <Reset resetClick={resetClick}></Reset>
    </div>
  );
}

export default App;
