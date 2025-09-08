import React from 'react'

const Results = ({score, totalQuestions, resetQuiz, rewatchQuiz}) => {
  return (
    <div>
      <h2>Kết quả</h2>
      <p className="result">Bạn trả lời đúng {score} / {totalQuestions} câu</p>
      <div className='resultButtonsContainer'>
        <button className="result-button" onClick={rewatchQuiz}>Xem lại</button>
        <button className="result-button" onClick={resetQuiz}>Làm lại</button>
      </div>
    </div>
  )
}

export default Results;
