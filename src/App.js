import {Component} from 'react'
import Loader from 'react-loader-spinner'
import ProjectShowCase from './components/ProjectShowCase'
import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'

import './App.css'

//This is the list (static data) used in the application. You can move it to any component if needed.

const categoriesList = [
  {id: 'ALL', displayText: 'All'},
  {id: 'STATIC', displayText: 'Static'},
  {id: 'RESPONSIVE', displayText: 'Responsive'},
  {id: 'DYNAMIC', displayText: 'Dynamic'},
  {id: 'REACT', displayText: 'React'},
]

// Replace your code here
const apiConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class App extends Component {
  state = {
    projectsData: [],
    select: 'ALL',
    apiStatus: apiConstants.initial,
  }

  componentDidMount() {
    this.getProjectsData()
  }

  getProjectsData = async () => {
    this.setState({apiStatus: apiConstants.inProgress})
    const {select} = this.state

    const apiUrl = `https://apis.ccbp.in/ps/projects?category=${select}`
    const options = {
      method: 'GET',
    }

    const response = await fetch(apiUrl, options)
    if (response.ok === true) {
      const fetchedData = await response.json()
      const updatedData = fetchedData.projects.map(eachItem => ({
        id: eachItem.id,
        name: eachItem.name,
        imageUrl: eachItem.image_url,
      }))
      this.setState({
        projectsData: updatedData,
        apiStatus: apiConstants.success,
      })
    } else {
      this.setState({
        apiStatus: apiConstants.failure,
      })
    }
  }

  onChangeSelectInput = event => {
    this.setState({select: event.target.value}, this.getProjectsData)
  }

  loadingView = () => (
    <div data-testid="loader" className="loader">
      <Loader type="ThreeDots" color="#00BFFF" height={50} width={50} />
    </div>
  )

  successView = () => {
    const {projectsData} = this.state
    return (
      <div className="main-container">
        <ul className="app-container">
          {projectsData.map(eachItem => (
            <ProjectShowCase key={eachItem.id} details={eachItem} />
          ))}
        </ul>
      </div>
    )
  }

  failureView = () => (
    <div className="failure-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/projects-showcase/failure-img.png"
        alt="failure view"
        className="failure-image"
      />
      <h1 className="header">Oops! Something Went Wrong</h1>
      <p className="paragraph">
        We cannot seem to find the page you are looking for
      </p>
      <button type="button" className="button" onClick={this.getProjectsData}>
        Retry
      </button>
    </div>
  )

  renderFinalApis = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case 'SUCCESS':
        return this.successView()
      case 'FAILURE':
        return this.failureView()
      case 'IN_PROGRESS':
        return this.loadingView()
      default:
        return null
    }
  }

  render() {
    const {select} = this.state
    return (
      <div>
        <nav className="nav-element">
          <img
            src="https://assets.ccbp.in/frontend/react-js/projects-showcase/website-logo-img.png"
            alt="website logo"
            className="website-image"
          />
        </nav>
        <div className="main-container">
          <ul className="select-container">
            <select
              className="select"
              value={select}
              onChange={this.onChangeSelectInput}
            >
              {categoriesList.map(eachItem => (
                <option key={eachItem.id} value={eachItem.id}>
                  {eachItem.displayText}
                </option>
              ))}
            </select>
          </ul>
          {this.renderFinalApis()}
        </div>
      </div>
    )
  }
}

export default App
