import { Outlet, Link } from 'react-router-dom';



const Layout = () => {
    return (
        <div className='min-h-screen bg-gray-50'>
            <nav className='bg-white shadow-lg'>
                <div className='max-w-7xl mx-auto px-4'>
                    <div className='flex justify-between items-center h-16'>
                        <Link to='/' className='text-xl font-bold'>MockInterView AI</Link>
                        <div className='space-x-4'>
                            <Link to='/dashboard'>Dashboard</Link>
                            <Link to='/login'>Login</Link>
                        </div>
                    </div>
                </div>
            </nav>
            <main className='max-w-7xl mx-auto px-4 py-8'>
                <Outlet />
            </main>
        </div>
    )
}


export default Layout;