import './index.css'

const ProjectShowCase = props => {
  const {details} = props
  const {name, imageUrl} = details
  return (
    <li className="app-list">
      <img src={imageUrl} alt={name} className="picture" />
      <p className="name">{name}</p>
    </li>
  )
}

export default ProjectShowCase
