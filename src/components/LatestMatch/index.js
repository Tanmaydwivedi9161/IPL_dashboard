// Write your code here
import './index.css'

const LatestMatch = props => {
  const {latestMatchDetails} = props
  const {
    competingTeamLogo,
    firstInnings,
    secondInnings,
    competingTeam,
    umpires,
    result,
    manOfTheMatch,
    date,
    venue,
  } = latestMatchDetails

  return (
    <div className="latest-match-container">
      <div className="left-container">
        <div className="left-text">
          <p className="competitor-team">{competingTeam}</p>
          <p className="date">{date}</p>
          <p className="venue">{venue}</p>
          <p className="result">{result}</p>
        </div>
        <img
          src={competingTeamLogo}
          alt={`latest match ${competingTeam}`}
          className="competitor-image"
        />
      </div>

      <div className="right-container">
        <p className="label">First Innings</p>
        <p className="value">{firstInnings}</p>
        <p className="label">Second Innings</p>
        <p className="value">{secondInnings}</p>
        <p className="label">Man Of The Match</p>
        <p className="value">{manOfTheMatch}</p>
        <p className="label">Umpires</p>
        <p className="value">{umpires}</p>
      </div>
    </div>
  )
}

export default LatestMatch
