import React from 'react';
import './EventPlanner.css'; // Import CSS file for styling
import Footer from './Footer';

const EventPlanner = () => {
    return (
        <div className="event-planner-container">
            <header>
                <h1>Welcome to Event-Heros Worldwide</h1>
            </header>

            {/* Section 1 */}
            <section className="description">
                <p>Plan and organize your events effortlessly with Event-Heros Worldwide. birthdays, weddings, corporate meetings, etc. We cover everything perfectly!</p>
                <button className="get-started-button">Get Started</button>
            </section>
            {/* Section 2 */}
             <section className="events_categories">
                {/* Events categories content */}
            </section>

            {/* Section 3 */}
            <section className="features">
                {/* Features content */}
            </section>

            {/* Section 4 */}
            <section className="testimonials">
                {/* Testimonials content */}
            </section>

            {/* Section 5 */}
            <section className="contact">
                {/* Contact content */}
            </section>

            <Footer />

        </div>
    );
};

export default EventPlanner;
