import { useState } from "react";
import { useNavigate } from 'react-router-dom'


const Register = () => {
    const [formData, setFormData] = useState({
        email: '',
        full_name: '',
        usrname: '',
        password: '',
    });

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await API.post('/register/', formData);
            localStorage.getItem('access_token', response.data.access)
            localStorage.getItem('refresh_token', response.data.refresh)
            navigate('/dashboard')
        } catch (error) {
            alert('Registration failed')
        }
    };
    return (
        <div className='p-6 max-w-md mx-auto'>
            <h2 className='text-2xl font-bold mb-4'>Register</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <input type="text" placeholder="Full Name" className="w-full p-3 border rounded" value={formData.full_name} onChange={(e) => setFormData({ ...formData, full_name: e.target.value })} />
                <input className="w-full p-3 border rounded" type="mail" placeholder="Email" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
                <input type="username" placeholder="Username" className="w-full p-3 border rounded" value={formData.usrname} onChange={(e) => setFormData({ ...formData, usrname: e.target.value })} />
                <input type="password" placeholder="Password" className="w-full p-3 border rounded" value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} />

                <button type="submit" className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700">
                    Register
                </button>
            </form>
        </div>
    );
};

export default Register;
