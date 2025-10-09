
import Banner from '../Banner/Banner';
import Banner2 from '../Banner2/Banner2';
import Trending from '../../Components/Trending/Trending';
import useApplications from '../../Hook/Hook';

const Home = () => {

    const { applications, loading } = useApplications();
    const alldata = applications;

    const data = alldata.slice(0, 8);

     if (loading) return  <p className='flex justify-center mt-[4em]'><span className=" loading loading-infinity loading-xl"></span></p>

    return (
        <div>
            <Banner></Banner>
            <Banner2></Banner2>
            <Trending data={data}></Trending>
        </div>
    );
};

export default Home;