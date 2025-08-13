// Write your code here
import './index.css'

const MatchCard = props => {
  const {matchDetails} = props
  const {competingTeamLogo, competingTeam, result, matchStatus} = matchDetails

  const winClass = matchStatus === 'Won' ? 'won' : 'lost'
  return (
    <div className="match-card-container">
      <img
        src={competingTeamLogo}
        alt={`competing team ${competingTeam}`}
        className="result-competator-image"
      />
      <p className="match-card-comp-team-heading">{competingTeam}</p>
      <p className="match-card-result-para">{result}</p>
      <p className={`result-status ${winClass}`}>{matchStatus}</p>
    </div>
  )
}

export default MatchCard
