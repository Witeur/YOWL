import axios from 'axios';

export default {
  data() {
    return {
      email: '',
      username: '',
      password: '',
    };
  },
  methods: {
    async handleRegister() {
      try {
        const response = await axios.post('http://localhost:3000/register', {
          email: this.email,
          username: this.username,
          password: this.password,
        });
        console.log('Réponse du serveur :', response.data);
      } catch (error) {
        console.error('Erreur lors de l\'inscription :', error.response?.data || error.message);
      }
    },
  },
};