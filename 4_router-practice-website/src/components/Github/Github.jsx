
import { useLoaderData } from 'react-router-dom'

function Github() {
    const data = useLoaderData()
    console.log(data)
    // const [data, setData] = useState([])
    // useEffect(() => {
    //  fetch('https://api.github.com/users/hiteshchoudhary')
    //  .then(response => response.json())
    //  .then(data => {
    //     console.log(data);
    //     setData(data)
    //  })
    // }, [])
    
  return (
    <div className=' bg-white/80 w-full max-w-[350px] mx-auto m-4  text-white p-4 text-3xl rounded-md shadow-md'>
    <img src={data.avatar_url} alt="Git picture" width={300} className='w-full object-cover rounded-md' />
    <div className='flex flex-col space-y-1 text-base text-gray-700 mt-4'>
        <h3 className=''><span className='font-semibold text-gray-900'>Full-Name:</span> {data.name}</h3>
        <p><span className='font-semibold text-gray-900'>Followers:</span> {data.followers}</p>
        <p><span className='font-semibold text-gray-900'>Live In:</span> {data.location}</p>
        <p><span className='font-semibold text-gray-900'>Repositries:</span> {data.public_repos}</p>
        <p><span className='font-semibold text-gray-900'>Twitter:</span> {data.twitter_username}</p>
        <p><span className='font-semibold text-gray-900'>Bio:</span> {data.bio}</p>
    </div>
    </div>
  )
}

export default Github

export const githubInfoLoader = async () => {
    const response = await fetch('https://api.github.com/users/usamaOffical')
    return response.json()
}