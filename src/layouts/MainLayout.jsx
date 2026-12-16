import { useState } from "react"
import { Outlet } from 'react-router'

import Header from "../components/Header/Header"
import Sidebar from "../components/Sidebar/Sidebar"

import PeriodProvider from '../contexts/PeriodProvider';

import "./MainLayout.css"

function MainLayout() {

    const [sidebarOpen, setSidebarOpen] = useState(false)

    function openSidebar() {
        setSidebarOpen(true)
    }

    function closeSidebar() {
        setSidebarOpen(false);
    }


    return (
        <PeriodProvider>
            <div className="main-layout">

                {sidebarOpen && (
                    <div className="sidebar-overlay" onClick={closeSidebar} />
                )}

                <Sidebar
                    isOpen={sidebarOpen}
                    onClose={closeSidebar}
                />

                <div className="layout-content">


                    <Header onMenuClick={openSidebar} />

                    <main className="page-content">
                        <Outlet />
                    </main>
                </div>
            </div>
        </PeriodProvider>
    )
}

export default MainLayout