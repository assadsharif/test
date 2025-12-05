module.exports = {
  bookSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Part 1: The Robotic Nervous System (ROS 2)',
      items: [
        '01-ros2/01-ros-fundamentals',
        '01-ros2/02-python-and-ros2',
        '01-ros2/03-describing-your-robot',
      ],
    },
    {
      type: 'category',
      label: 'Part 2: The Digital Twin (Gazebo & Unity)',
      items: [
        '02-digital-twin/01-intro-to-physics-sim',
        '02-digital-twin/02-building-virtual-worlds',
        '02-digital-twin/03-high-fidelity-sim',
      ],
    },
    {
      type: 'category',
      label: 'Part 3: The AI-Robot Brain (NVIDIA Isaac™)',
      items: [
        '03-ai-robot-brain/01-synthetic-data-gen',
        '03-ai-robot-brain/02-accelerated-perception',
        '03-ai-robot-brain/03-autonomous-navigation',
      ],
    },
    {
      type: 'category',
      label: 'Part 4: Vision-Language-Action (VLA)',
      items: [
        '04-vision-language-action/01-voice-commands',
        '04-vision-language-action/02-language-to-action',
        '04-vision-language-action/03-capstone-project',
      ],
    },
  ],
};