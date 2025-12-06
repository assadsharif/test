module.exports = {
  bookSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Part 1: The Robotic Nervous System (ROS 2)',
      items: [
        'ros2/ros-fundamentals',
        'ros2/python-and-ros2',
        'ros2/describing-your-robot',
      ],
    },
    {
      type: 'category',
      label: 'Part 2: The Digital Twin (Gazebo & Unity)',
      items: [
        'digital-twin/intro-to-physics-sim',
        'digital-twin/building-virtual-worlds',
        'digital-twin/high-fidelity-sim',
      ],
    },
    {
      type: 'category',
      label: 'Part 3: The AI-Robot Brain (NVIDIA Isaac™)',
      items: [
        'ai-robot-brain/synthetic-data-gen',
        'ai-robot-brain/accelerated-perception',
        'ai-robot-brain/autonomous-navigation',
      ],
    },
    {
      type: 'category',
      label: 'Part 4: Vision-Language-Action (VLA)',
      items: [
        'vision-language-action/voice-commands',
        'vision-language-action/language-to-action',
        'vision-language-action/capstone-project',
      ],
    },
  ],
};