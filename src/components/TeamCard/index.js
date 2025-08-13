// Write your code here
import {Link} from 'react-router-dom'
import './index.css'

const TeamCard = props => {
  const {allTeams} = props
  const {id, name, teamImageUrl} = allTeams
  return (
    <Link to={`/team-matches/${id}`} className="link">
      <li className="teamcard-container">
        <div className="team-card">
          <img src={teamImageUrl} alt={name} className="team-logo" />
          <p className="team-name">{name}</p>
        </div>
      </li>
    </Link>
  )
}

export default TeamCard
