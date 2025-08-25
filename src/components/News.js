import React, { Component } from 'react'
import NewsItem from './NewsItem'
import Spinner from './Spinner';
import PropTypes from 'prop-types'
import InfiniteScroll from "react-infinite-scroll-component";
export class News extends Component {
  static defaultProps = {
    country: "in",
    pageSize: 8,
    category: 'general'
  }
  static propTypes = {
    country: PropTypes.string,
    pageSize: PropTypes.number,
    category: PropTypes.string,
  }
  constructor(props) {
    super(props);
    console.log("hello")
    this.state = {
      articles: [],
      loading: false,
      page: 1,
      totalResults: 0,
    };
    document.title = `NewsMonkey-${this.props.category}`;
  }

  async updateNews() {
    console.log('cdm');
    const url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=286c25119571473aa6b7ae31fc7c5497&page=${this.state.page}&pageSize=${this.props.pageSize}`;
    this.setState({ loading: true });
    let data = await fetch(url);
    let parsedData = await data.json();
    console.log(parsedData);
    console.log("Articles returned:", parsedData.articles.length);

    this.setState({
      articles: parsedData.articles,
      totalResults: parsedData.totalResults,
      loading: false
    });
  }

  async componentDidMount() {
    console.log('cdm');
    // const url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=286c25119571473aa6b7ae31fc7c5497&pageSize=${this.props.pageSize}`;
    // this.setState({loading:true});
    // let data = await fetch(url);
    // let parsedData = await data.json();
    // console.log(parsedData);
    // console.log("Articles returned:", parsedData.articles.length);

    // this.setState({
    //   articles: parsedData.articles,
    //   totalResults: parsedData.totalResults,
    //   loading:false
    // });
    this.updateNews();
  }

  handlePrevClick = async () => {
    console.log("handle prev");
    // let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=286c25119571473aa6b7ae31fc7c5497&page=${this.state.page-1}&pageSize=${this.props.pageSize}`;
    // this.setState({loading:true});
    // let data = await fetch(url);
    //     let parsedData = await data.json();
    //     console.log(parsedData);
    //     this.setState({
    //       page:this.state.page-1,
    //       articles: parsedData.articles,
    //       loading:false
    // })
    this.setState({ page: this.state.page + 1 });
    this.updateNews();
  }
  fetchMoreData = async () => {
    const nextPage = this.state.page + 1;
    const url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=286c25119571473aa6b7ae31fc7c5497&page=${nextPage}&pageSize=${this.props.pageSize}`;
    
    let data = await fetch(url);
    let parsedData = await data.json();
  
    this.setState({
      articles: this.state.articles.concat(parsedData.articles),
      totalResults: parsedData.totalResults,
      page: nextPage
    });
  }
  
  
  handleNextClick = async () => {
    // const { page, totalResults } = this.state;
    // // if above is written then no need to write this.state.page or this.state.totalResults

    // const maxPage = Math.ceil(totalResults /this.props.pageSize);

    // if (page >= maxPage) {
    //   console.log("Last page reached");
    //   return;
    // }


    // const url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=286c25119571473aa6b7ae31fc7c5497&page=${this.state.page + 1}&pageSize=${this.props.pageSize}`;
    // this.setState({loading:true});



    // let data = await fetch(url);
    // let parsedData = await data.json();

    // this.setState({
    //   page: page + 1,
    //   articles: parsedData.articles,
    //   loading:false
    // });
    this.setState({ page: this.state.page + 1 });
    this.updateNews();
  };
  render() {
    return (
      <div className='container my-3'>
        <h1 className='text-center'>NewsMonkey-Top {this.props.category} Headlines</h1>
        {this.state.loading && <Spinner />}
        <InfiniteScroll
  dataLength={this.state.articles.length}
  next={this.fetchMoreData}
  hasMore={this.state.articles.length < this.state.totalResults}
  loader={
    this.state.articles.length < this.state.totalResults ? (
      <div style={{ display: "flex", justifyContent: "center" }}>
        <Spinner />
      </div>
    ) : null
  }
>
  <div className="container">
    <div className="row">
      {this.state.articles.map((element) => (
        <div className="col-md-4" key={element.url}>
          <NewsItem
            title={element.title ? element.title.slice(0, 45) : ""}
            description={element.description ? element.description.slice(0, 88) : ""}
            imgUrl={
              element.urlToImage
                ? element.urlToImage......
                : "https://t4.ftcdn.net/jpg/02/97/89/83/240_F_297898324_MChBonifCVYxyq39JPQCGtba2VinAFgN.jpg"
            }
            newsUrl={element.url}
            author={element.author || "Unknown"}
            date={element.publishedAt}
            source={element.source.name}
          />
        </div>
      ))}
    </div>
  </div>
</InfiniteScroll>

        {/* <div className='container d-flex justify-content-between'>
          <button disabled={this.state.page <= 1} type="button" className="btn btn-dark" onClick={this.handlePrevClick}>&laquo;Previous</button>
          <button disabled={this.state.page >= Math.ceil(this.state.totalResults / this.props.pageSize)} type="button" className="btn btn-dark" onClick={this.handleNextClick}>Next &rarr;</button>
        </div> */}
      </div>
    )
  }
}

export default News
