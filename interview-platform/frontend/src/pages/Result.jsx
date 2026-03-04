import { useParams } from 'react-router-dom';

const Result = () => {
    const { id } = useParams();

    return (
        <div className='p-6 max-w-md mx-auto'>
            <h2 className='text-2xl font-bold mb-4'>Interview Results {id && `for Session #${id}`}</h2>
            <p className='text-gray-600'>Result analysis coming soon.</p>
        </div>
    );
};

export default Result;
