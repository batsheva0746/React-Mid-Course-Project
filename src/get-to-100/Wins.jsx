const Wins = ({ userWin }) => {
  return (
    <div className="wins-container">
      <h1>The Winning Users 🏆</h1>
      <div >
        {userWin.length === 0 && <h2>No winners yet!</h2>}
        {userWin.map(user=>{
          return (
            <div className="userName">
              <span>{user.name}</span>
              <span>Steps: {user.steps}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Wins