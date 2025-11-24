const Home = ({ images }) => {
  return (
    <>
      <div className="container-fluid mt-4 ">
        <div className="row">

          {images.map((image) => {
            return (
              <div key={image.id} className="col-md-4 mb-4">

                <div className="card shadow-sm">
                  <img
                    src={image.src.large}
                    alt={image.photographer}
                    className="card-img-top"
                    style={{ height: "300px", objectFit: "cover" }}
                  />

                  <div className="card-body">
                    <h5 className="card-title">{image.photographer}</h5>
                    <a
                      href={image.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-dark text-white mt-2 btn-sm"
                    >
                  Get more images
                    </a>
                  </div>
                </div>

              </div>
              
              
            );
          })}

        </div>
      </div>
      {
images.length != 0 && (
<div className='text-center'>
<a href="#top" className='btn btn-dark my-5 '>Back to top</a>
</div>
)
}
    </>
  );
};

export default Home;