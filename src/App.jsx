import React, { useState } from "react";
import { Box, Typography, Paper, Checkbox, Divider, Grid, Button, Container } from "@mui/material";
import { motion } from "framer-motion";
import { FitnessCenter, Book, School, CalendarToday, Work, DirectionsWalk } from "@mui/icons-material";

// Monthly and Weekly Goal Data
const januaryGoals = {
  Deutsch: "Finish A1.2 lessons",
  Tech: "Install Arch Linux, explore 3 Kali tools",
  PersonalGrowth: "Read 1 leadership book, practice public speaking 2 times",
  Health: "Exercise 3x per week, eat balanced meals",
  Community: "Be active in programming TG 5x per week, write 3 posts in life TG",
};

// Weekly Plan for Monday to Sunday
const weeklyPlan = {
  Monday: {
    LanguageLearning: [
      { task: "20 min vocabulary practice", icon: <School /> },
      { task: "Practice speaking for 20 min", icon: <School /> },
    ],
    TechnologyAndCareer: [
      { task: "Learn Kali Linux tool X", icon: <Work /> },
    ],
    PersonalGrowth: [
      { task: "Read 10 pages of a soft skills book", icon: <Book /> },
    ],
    HealthAndLifestyle: [
      { task: "10 min workout + relaxation", icon: <FitnessCenter /> },
      { task: "Masaai exercises for height", icon: <DirectionsWalk /> },
    ],
    CommunityAndPresence: [
      { task: "Post in the programming channel", icon: <CalendarToday /> },
    ],
    Placeholders: [
      "Stretch for 5 minutes after waking up.",
      "Drink 2 glasses of water before starting the day.",
      "Write down your top 3 priorities for the day.",
      "Practice gratitude (list 3 things you're thankful for).",
      "Review vocabulary flashcards for 10 minutes.",
      "Plan tomorrow's tasks before sleeping.",
      "Read a short article related to technology.",
      "Do a quick breathing exercise (2-3 minutes).",
      "Take a 5-minute break every hour during work.",
      "Spend 5 minutes organizing your workspace.",
      "Review what you learned today before sleeping.",
      "Take a 10-minute walk outside for fresh air.",
      "Prepare a healthy snack or meal for the day.",
      "Write a short journal entry about your day.",
      "Listen to a motivational podcast or video.",
      "Reach out to someone you haven't spoken to in a while.",
      "Write down one positive thing that happened today.",
      "Spend 15 minutes reading or learning something new.",
      "Reflect on one mistake and how you can improve.",
      "Meditate or relax for 5 minutes before sleeping.",
      "Share an interesting fact in the programming channel.",
      "Help someone with a question or problem.",
      "Write one professional goal you want to achieve.",
      "Check your posture and adjust if needed.",
      "Limit social media use for the day.",
      "Smile at yourself in the mirror for 30 seconds.",
      "Review your finances or track expenses for 5 minutes.",
      "Take a digital detox for 1 hour.",
      "Learn one new word in a foreign language.",
      "◯", // Leave a few spots empty for flexibility
    ],
  },
  Tuesday: {
    LanguageLearning: [
      { task: "Read a German book for 15 min", icon: <Book /> },
    ],
    TechnologyAndCareer: [
      { task: "Work on Arch Linux installation", icon: <Work /> },
    ],
    PersonalGrowth: [
      { task: "Watch a leadership video", icon: <Book /> },
    ],
    HealthAndLifestyle: [
      { task: "Spend time with friends", icon: <FitnessCenter /> },
    ],
    CommunityAndPresence: [
      { task: "Share a life update in Telegram", icon: <CalendarToday /> },
    ],
    Placeholders: [
      "Review your to-do list and reprioritize if needed.",
      "Learn one new shortcut in your text editor or IDE.",
      "Spend 10 minutes stretching or light yoga.",
      "Research one interesting tech topic and summarize it.",
      "Take a short nap if you're feeling tired.",
      "Write down 1 career goal for the month.",
      "Practice gratitude (list 3 things you're thankful for).",
      "Listen to a calming playlist while working.",
      "Create a small task to challenge yourself today.",
      "Check in with a friend or family member.",
      ...Array(6).fill("◯"), // Fill the rest with flexible spots
    ],
  },
  Wednesday: {
    LanguageLearning: [{ task: "Write 10 German sentences", icon: <Book /> }],
    TechnologyAndCareer: [
      { task: "Study Data Analytics course", icon: <Work /> },
    ],
    PersonalGrowth: [
      { task: "Practice public speaking for 15 min", icon: <School /> },
    ],
    HealthAndLifestyle: [
      { task: "Do yoga and prepare a healthy meal", icon: <FitnessCenter /> },
    ],
    CommunityAndPresence: [
      { task: "Help someone in the frontend channel", icon: <CalendarToday /> },
    ],
    Placeholders: [
      "Learn a random fact or trivia for fun.",
      "Go for a quick walk or jog for fresh air.",
      "Spend 10 minutes organizing your workspace.",
      "Review today's achievements and lessons.",
      "Meditate for 5 minutes before sleeping.",
      "Drink 2 glasses of water in the afternoon.",
      "Stretch for 5 minutes after waking up.",
      "Drink a full glass of water.",
      "Write down today's goals.",
      "Take a mindful breathing break.",
      "Learn one fun fact.",
      "Watch an educational video.",
      "Journal about your day.",
      "Do a quick physical exercise (push-ups, squats).",
      "Organize your desk for 10 minutes.",
      "Write an encouraging message to yourself.",
      "Spend 15 minutes reading a book.",
      "Explore one new tech tool.",
      "Help a friend with their work.",
      "Write down a positive affirmation.",
      "Reflect on your weekly progress.",
      "Plan tomorrow's priorities.",
      "Walk around your home or workplace.",
      "Avoid social media for 30 minutes.",
      "Try a new productivity technique.",
      "Review your monthly goals.",
      "Listen to calming music for 5 minutes.",
      "Learn a new vocabulary word.",
      "Spend time with a pet or family member.",
      "Write down three things you’re grateful for.",
      "Visualize achieving a goal."      
    ],
  },
  // Repeat for Thursday, Friday, Saturday, and Sunday
};

// App Component
const App = () => {
  const [checked, setChecked] = useState({});

  const handleCheck = (day, task) => {
    setChecked((prev) => ({
      ...prev,
      [`${day}-${task}`]: !prev[`${day}-${task}`],
    }));
  };

  return (
    <Container>
      <Box sx={{ p: 3, background: "#e3f2fd", minHeight: "100vh" }}>
        <Typography
          variant="h3"
          align="center"
          gutterBottom
          component={motion.div}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Weekly Planner & Goals Tracker
        </Typography>

        {/* January Goals */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="h4" sx={{ fontWeight: "bold" }}>
            January Goals
          </Typography>
          <Divider sx={{ mb: 2 }} />
          <Box sx={{ background: "#f5f5f5", p: 2, borderRadius: "5px" }}>
            <Typography variant="h6">Deutsch: {januaryGoals.Deutsch}</Typography>
            <Typography variant="h6">Tech: {januaryGoals.Tech}</Typography>
            <Typography variant="h6">Personal Growth: {januaryGoals.PersonalGrowth}</Typography>
            <Typography variant="h6">Health: {januaryGoals.Health}</Typography>
            <Typography variant="h6">Community: {januaryGoals.Community}</Typography>
          </Box>
        </Box>

        {/* Weekly Plan */}
        {Object.keys(weeklyPlan).map((day, index) => (
          <Box key={index} sx={{ mb: 3 }}>
            <Typography variant="h4" sx={{ fontWeight: "bold", textAlign: "center" }}>
              {day}
            </Typography>
            <Grid container spacing={2}>
              {Object.keys(weeklyPlan[day]).map((focusArea, index) => (
                <Grid item xs={12} sm={6} lg={4} key={index}>
                  <Paper elevation={3} sx={{ p: 2, borderRadius: "10px", background: "#e3f2fd" }}>
                    <Typography variant="h6" sx={{ fontWeight: "bold", textAlign: "center" }}>
                      {focusArea.replace(/([A-Z])/g, " $1")}
                    </Typography>
                    <Divider sx={{ mb: 2 }} />
                    {/* {weeklyPlan[day][focusArea].map((task, idx) => (
                      <Box key={idx} sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                        <Checkbox
                          color="primary"
                          checked={checked[`${day}-${task.task}`] || false}
                          onChange={() => handleCheck(day, task.task)}
                        />
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                          {task.icon}
                          <Typography variant="body2">{task.task}</Typography>
                        </Box>
                      </Box>
                    ))} */}
                    {/* Empty placeholders */}
                    {focusArea === "Placeholders" &&
  weeklyPlan[day].Placeholders.map((placeholder, idx) => (
    <Box key={idx} sx={{ display: "flex", alignItems: "center", mb: 1 }}>
      <Checkbox
        color="primary"
        checked={checked[`${day}-Placeholder-${idx}`] || false}
        onChange={() =>
          setChecked((prev) => ({
            ...prev,
            [`${day}-Placeholder-${idx}`]: !prev[`${day}-Placeholder-${idx}`],
          }))
        }
      />
      <Typography variant="body2">{placeholder}</Typography>
    </Box>
  ))}

                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Box>
        ))}

        {/* Track Progress Button */}
        <Box sx={{ mt: 4, textAlign: "center" }}>
          <Button variant="contained" color="primary" sx={{ padding: "10px 20px" }}>
            Track Progress
          </Button>
        </Box>
      </Box>
    </Container>
  );
};

export default App;
