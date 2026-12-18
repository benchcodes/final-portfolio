import { usePortfolioContent } from '../context/usePortfolioContent'

function Profile() {
  const portfolioContent = usePortfolioContent()
  return (
    <div className="profile-float profile-scene relative" aria-label="Profile portrait">
      <div className="profile-frame relative rounded-full p-[3px]">
        <div className="profile-frame-inner relative overflow-hidden rounded-full p-1">
          <img
            src={portfolioContent.profilePhoto}
            alt={portfolioContent.name}
            className="h-40 w-40 rounded-full object-cover sm:h-56 sm:w-56"
          />
        </div>
      </div>
      <div className="profile-status">
        <span aria-hidden="true" /> Open to internships
      </div>
    </div>
  )
}

export default Profile
