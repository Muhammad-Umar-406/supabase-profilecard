import React, { useEffect, useState } from 'react'
import supabase from '../../supabase'

const ProfileCard = () => {
    const [data, setData] = useState(null);

    useEffect(() => {
        const fetchProfile = async () => {
            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', 1)
                .single();

            if (error) {
                console.error('Error fetching profile:', error);
            } else {
                setData(data);
            }
        };
        fetchProfile();
    }, []);

    if (!data) {
        return <p>Loading...</p>;
    }

    return (
        <div className="profile-card">
            <h1>Name: {data.display_name}</h1>
            <h2 className="profile-name">Username: {data.username}</h2>
            <h2>Email: {data.email}</h2>
            <h4>Age: {data.age}</h4>
        </div>
    );
};

export default ProfileCard;
