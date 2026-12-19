import { usePortfolioContent } from '../context/usePortfolioContent'

function Profile() {
  const portfolioContent = usePortfolioContent()
  return (
    <div className="profile-float profile-scene relative order-1 flex flex-col items-center md:order-2">
      <div className="profile-frame relative rounded-full p-1">
        <div className="profile-frame-inner relative overflow-hidden rounded-full p-1">
          <img
            src={portfolioContent.profilePhoto}
            alt={portfolioContent.name}
            width="1254"
            height="1254"
            fetchPriority="high"
            className="h-48 w-48 rounded-full object-cover sm:h-64 sm:w-64 lg:h-72 lg:w-72"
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
