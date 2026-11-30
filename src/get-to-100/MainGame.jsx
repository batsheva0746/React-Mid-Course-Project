import UserCard from "./UserCard"

const MainGame = ({users,updateUser,leaveUser}) => {
    return <div className="game-container">
    {users.map(user=><UserCard key={user.id}  user={user} updateUser={updateUser} leaveUser={leaveUser}/>)}
    </div>
}
export default MainGame