

function ProfileCard(props){


    return(
        <div className="card text-center b-3 m-2 shadow">
            <div>
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdZx-GfEi_UYUUDPA9VrXnczRdqv2L9Oa86ECPZsDoCvNfa-LsYJYnaYLhhtjah2_k1NKKJ095pZEC2DcjDG8ShVBVw73kkuB4UxBiwQ&s=10" 
                alt="Surya Photo"/>
                <div className="card-body">
                    <h2 className="card-title">{props.name}</h2>
                    <p className="card-text">age:{props.age}</p>
                    <p className="card-text">{props.biodata}</p>

                    
                </div>
            </div>

        </div>

    );
}
export default ProfileCard;