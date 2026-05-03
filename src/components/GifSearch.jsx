import axios from "axios";
import React, {Component} from "react";
axios.defaults.baseURL = "https//api.giphy.com/v1/gifs"
export default class GifSearch extends Component{
    state ={
        props: '',
        gifs: []
    }
handleChange = (event) =>{
    console.log(event.target.value)
    this.setState({
        props: event.target.value
    })
}
 handleSubmit = async () =>{
    console.log(this.state.props)
    const responce = await axios.get('/search', {params:{api_key: 'g3Zp8UQP2ZG7ZfmmkrMym892hn8iz0Up', q: this.state.props, limit: 10}})
    console.log(responce)
    this.setState({
        gifs: responce.data.data
    })
}
    render(){
        return(
        <>
        <input onChange={this.handleChange}/>
        <button onClick={this.handleSubmit}>Search</button>
        <ul>
            {
                this.state.gifs.map((gif) => (
                    <li key={gif.id}>
                    <img src={gif.images.url}/>
                    </li>
                ))
            }
        </ul>
        </>
        )
    }
}
