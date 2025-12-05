---
id: 0001
title: Establish Constitution for Physical AI Project
stage: constitution
date: 2025-12-06
surface: agent
model: gemini
feature: none
branch: main
user: unknown
command: /sp.constitution
labels: [constitution, Physical AI, Humanoid Robotics]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - .specify/memory/constitution.md
  - .specify/templates/plan-template.md
tests:
  - none
---

## Prompt

/sp.constitution Physical AI & Humanoid Robotics
Focus and Theme: AI Systems in the Physical World. Embodied Intelligence.
Goal: Bridging the gap between the digital brain and the physical body. Students
apply their AI knowledge to control Humanoid Robots in simulated and real-world
environments.
Quarter Overview
The future of AI extends beyond digital spaces into the physical world. This capstone
quarter introduces Physical AI—AI systems that function in reality and comprehend
physical laws. Students learn to design, simulate, and deploy humanoid robots
capable of natural human interactions using ROS 2, Gazebo, and NVIDIA Isaac.
● Module 1: The Robotic Nervous System (ROS 2)
○ Focus: Middleware for robot control.
○ ROS 2 Nodes, Topics, and Services.
○ Bridging Python Agents to ROS controllers using rclpy.
○ Understanding URDF (Unified Robot Description Format) for
humanoids.
● Module 2: The Digital Twin (Gazebo & Unity)
○ Focus: Physics simulation and environment building.
○ Simulating physics, gravity, and collisions in Gazebo.
○ High-fidelity rendering and human-robot interaction in Unity.
○ Simulating sensors: LiDAR, Depth Cameras, and IMUs.
● Module 3: The AI-Robot Brain (NVIDIA Isaac™)
○ Focus: Advanced perception and training.
○ NVIDIA Isaac Sim: Photorealistic simulation and synthetic data
generation.
○ Isaac ROS: Hardware-accelerated VSLAM (Visual SLAM) and
navigation.
○ Nav2: Path planning for bipedal humanoid movement.
● Module 4: Vision-Language-Action (VLA)
○ Focus: The convergence of LLMs and Robotics.
○ Voice-to-Action: Using OpenAI Whisper for voice commands.
○ Cognitive Planning: Using LLMs to translate natural language ("Clean
the room") into a sequence of ROS 2 actions.
○ Capstone Project: The Autonomous Humanoid. A final project where a
simulated robot receives a voice command, plans a path, navigates
obstacles, identifies an object using computer vision, and manipulates
it.

## Response snapshot

I have updated the project constitution based on the principles of Physical AI and Humanoid Robotics you've provided. I also updated the plan template to reflect the new constitution.

## Outcome

- ✅ Impact: The project now has a constitution that defines its core principles. The plan template has been updated to align with the constitution.
- 🧪 Tests: none
- 📁 Files: 2 files modified: `.specify/memory/constitution.md`, `.specify/templates/plan-template.md`
- 🔁 Next prompts: none
- 🧠 Reflection: The user provided a detailed description of the project, which made it easy to extract the core principles for the constitution.

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): PASS
- Prompt variant (if applicable): null
- Next experiment (smallest change to try): none