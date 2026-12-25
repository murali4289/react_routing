import {Component} from 'react'
import Loader from 'react-loader-spinner'

import BlogList from '../BlogList'
import './index.css'

class Home extends Component {
  state = {
    blogsData: [],
    isLoading: true,
  }

  componentDidMount() {
    this.getBlogsData()
  }

  getBlogsData = async () => {
    const response = await fetch('https://apis.ccbp.in/blogs')
    const data = await response.json()
    const formattedData = data.map(eachItem => ({
      id: eachItem.id,
      title: eachItem.title,
      imageUrl: eachItem.image_url,
      avatarUrl: eachItem.avatar_url,
      author: eachItem.author,
      topic: eachItem.topic,
    }))

    this.setState({blogsData: formattedData, isLoading: false})
  }

  render() {
    const {blogsData, isLoading} = this.state

    return (
      <div className="home-container">
        <div className="user-info-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/profile-img.png"
            alt="profile"
            className="profile-img"
          />
          <h1 className="user-name">Wade Warren</h1>
          <p className="user-role">Software developer at UK</p>
        </div>
        {isLoading ? (
          <div data-testid="loader">
            <Loader type="TailSpin" color="#00bfff" height={50} width={50} />
          </div>
        ) : (
          <BlogList blogsData={blogsData} />
        )}
      </div>
    )
  }
}

export default Home
