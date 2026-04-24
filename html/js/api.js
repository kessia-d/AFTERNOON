const API_URL = 'http://localhost:5000/api';

const api = {
    getAllUsers :async function () {
        return fetch(`${API_URL}'/this.getAllUsers`,{
            mrthod: "GET",
        Headers:{
            Autholization: `Bearer ${localStorage.getItem("token")}`, 
        },
        }).then(function (res){
return res.json();
        });
    },
};
