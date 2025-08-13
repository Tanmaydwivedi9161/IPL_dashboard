// Write your code here
import {Component} from 'react'
import './index.css'
import Loader from 'react-loader-spinner'
import LatestMatch from '../LatestMatch'
import MatchCard from '../MatchCard'

const teamColor = {
  RCB: '#d91c1f',
  MI: ' #4f5db0',
  CSK: '#f7db00',
  KKR: '#3b0a52',
  DC: '#17449b',
  SRH: '#f26d22',
  RR: '#13418b',
  KXP: '#a4261d',
}

class TeamMatches extends Component {
  state = {teamData: {}, isLoading: true}

  componentDidMount() {
    this.getData()
  }

  getData = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params
    const response = await fetch(`https://apis.ccbp.in/ipl/${id}`)
    const data = await response.json()
    const formattedData = {
      teamBannerUrl: data.team_banner_url,
      latestMatchDetails: {
        umpires: data.latest_match_details.umpires,
        result: data.latest_match_details.result,
        manOfTheMatch: data.latest_match_details.man_of_the_match,
        id: data.latest_match_details.id,
        date: data.latest_match_details.date,
        venue: data.latest_match_details.venue,
        competingTeam: data.latest_match_details.competing_team,
        competingTeamLogo: data.latest_match_details.competing_team_logo,
        firstInnings: data.latest_match_details.first_innings,
        secondInnings: data.latest_match_details.second_innings,
        matchStatus: data.latest_match_details.match_status,
      },
      recentMatches: data.recent_matches.map(each => ({
        umpires: each.umpires,
        result: each.result,
        manOfTheMatch: each.man_of_the_match,
        id: each.id,
        date: each.date,
        venue: each.venue,
        competingTeam: each.competing_team,
        competingTeamLogo: each.competing_team_logo,
        firstInnings: each.first_innings,
        secondInnings: each.second_innings,
        matchStatus: each.match_status,
      })),
    }
    this.setState({teamData: formattedData, isLoading: false})
  }

  render() {
    const {teamData, isLoading} = this.state
    const {teamBannerUrl, latestMatchDetails, recentMatches} = teamData
    const {match} = this.props
    const {params} = match
    const {id} = params
    const bgColor = teamColor[id] || '#000000'
    return (
      <div style={{backgroundColor: bgColor}}>
        {isLoading ? (
          <div data-testid="loader">
            <Loader type="Oval" color="#ffffff" height={50} width={50} />
          </div>
        ) : (
          <>
            <div className="team-matches-container">
              <img
                src={teamBannerUrl}
                alt="team banner"
                className="banner-image"
              />
              <h3 className="letest-match">Latest Matches</h3>
              <div className="latest-match-card-container">
                <LatestMatch latestMatchDetails={latestMatchDetails} />
              </div>
              <div className="all-matches-result-contianer">
                {recentMatches.map(eachMatch => (
                  <li key={eachMatch.id}>
                    <MatchCard matchDetails={eachMatch} />
                  </li>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    )
  }
}

export default TeamMatches
