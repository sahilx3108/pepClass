import React from 'react'
import { Button } from "@/components/ui/button";
import {NavLink} from 'react-router'
const Navbar = () => {
  return (
    <nav className='flex h-14 shadow-sm items-center justify-between  px-10'>
        <div>
            <h1 className ='text-3xl font-semibold tracking-tighter'>Imagine</h1>
        </div>
        <div className='flex gap-4'>
            <Button>
            <NavLink to="/">Home</NavLink>
            </Button>
            <Button>
            <NavLink to="/about">About</NavLink>
            </Button>
        </div>
        <div className='flex gap-4'>
            <Button>
            <NavLink to="/auth/login">Login</NavLink>
            </Button>
            <Button>
            <NavLink to="/auth/register">Register</NavLink>
            </Button>
        </div>
    </nav>
    )
}

export default Navbar;