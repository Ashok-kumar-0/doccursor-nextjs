"use client"

export default function AboutMe(){
    return (
        <div className="card">
            <div className="card-body">
                <h4 className="card-title">About Me</h4>
                <div className="form-group mb-0">
                    <label>Biography</label>
                    <textarea className="form-control" rows={5}></textarea>
                </div>
            </div>
        </div>
    );
};
