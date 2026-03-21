import {Link} from 'react-router'
export default function Header () {
    return (
        <div className="flex justify-center min-w-[50%] bg-green-200 px-5 py-4"> 
            <div className="flex flex-row gap-4 font-bold text-[14px] "> 
                <nav className="flex flex-row gap-4"> 
                   
              <Link className="border px-4 py-1 rounded-sm bg-amber-200 "  to="/bai1">Bài 1 </Link>
                   
                <Link className="border px-4 py-1 rounded-sm bg-purple-400 " to="/bai2"> Bài 2</Link>
                <Link className="border px-4 py-1 rounded-sm bg-red-400 " to="/bai3"> Bài 3</Link>
                <Link className="border px-4 py-1 rounded-sm bg-blue-300 " to="/bai4"> Bài 4</Link>
                </nav>
            </div>

        </div>
    )
}