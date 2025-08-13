
export const addUserToLocalStorage = (user)=>{
    localStorage.setItem('user', JSON.stringify(user));
};

export const removeUserFromLocalStorage =()=>{
    localStorage.removeItem('user');
};
export const getUserFromLocalStorage =()=>{
    const data = localStorage.getItem('user');
    return data ? JSON.parse(data) : null;
};