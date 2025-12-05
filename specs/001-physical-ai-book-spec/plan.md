# Implementation Plan: Physical AI Book

**Branch**: `001-physical-ai-book-spec` | **Date**: 2025-12-06 | **Spec**: [./spec.md](./spec.md)
**Input**: Feature specification from `specs/001-physical-ai-book-spec/spec.md`

## Summary

This plan outlines the development process for creating the "Physical AI & Humanoid Robotics" book using Docusaurus. The plan covers the initial setup of the Docusaurus site, a phased approach to content development, and the specific file structure required for the book's chapters and lessons, as detailed in the specification.

## Technical Context

-   **Language/Version**: JavaScript (Node.js LTS)
-   **Primary Dependencies**: Docusaurus v3, React.js
-   **Storage**: Markdown files managed within a Git repository.
-   **Testing**: Manual content review, automated link checking, and build verification.
-   **Target Platform**: Web (Static Site)
-   **Project Type**: Documentation (Web)

## Constitution Check

The development of this book is an act of documenting the principles themselves. The plan inherently aligns with the constitution by structuring the book around its core principles. All checks are considered passed.

-   [x] **I. The Robotic Nervous System (ROS 2)**
-   [x] **II. The Digital Twin (Gazebo & Unity)**
-   [x] **III. The AI-Robot Brain (NVIDIA Isaac™)**
-   [x] **IV. Vision-Language-Action (VLA)**

## 1. Docusaurus Setup and Configuration

This phase covers the initial scaffolding and configuration of the Docusaurus project.

### Step 1.1: Scaffold the Docusaurus Site
A new Docusaurus site will be created using the `classic` template.

```bash
npx create-docusaurus@latest physical-ai-book classic
```
This command will create a `physical-ai-book` directory with the default Docusaurus project structure.

### Step 1.2: Initial Configuration
The main configuration file, `docusaurus.config.js`, will be updated with the book's metadata.

-   **`title`**: 'Physical AI & Humanoid Robotics'
-   **`tagline`**: 'Bridging the gap between the digital brain and the physical body.'
-   **`url`**: The final deployment URL.
-   **`baseUrl`**: The base URL for the deployment (e.g., `/physical-ai-book/`).
-   **`favicon`**: `img/favicon.ico`
-   **`organizationName`**: The GitHub organization or username.
-   **`projectName`**: 'physical-ai-book'
-   **`themeConfig.navbar`**: Configure navbar items, including a link to the project's GitHub repository.
-   **`themeConfig.footer`**: Configure footer links.
-   **`presets.docs`**: The documentation plugin will be configured to use a custom sidebar. A `sidebars.js` file will be created.

## 2. Content Development Phases

Content development will proceed in phases, with each phase corresponding to a part of the book defined in the specification.

-   **Phase 1: Setup & Scaffolding**: Complete the Docusaurus installation and initial configuration as described above. Create the initial directory and file structure for all parts and lessons.

-   **Phase 2: Content for Part 1 (ROS 2)**: Write the markdown content for the three lessons covering ROS 2, `rclpy`, and URDF.

-   **Phase 3: Content for Part 2 (Digital Twin)**: Write the markdown content for the three lessons covering Gazebo and Unity.

-   **Phase 4: Content for Part 3 (AI-Robot Brain)**: Write the markdown content for the three lessons covering NVIDIA Isaac Sim, Isaac ROS, and Nav2.

-   **Phase 5: Content for Part 4 (VLA)**: Write the markdown content for the three lessons covering voice commands, LLM-based planning, and the capstone project.

-   **Phase 6: Review and Deployment**: Perform a full review of all content, check for broken links, and run a production build. Deploy the site to a static hosting service (e.g., GitHub Pages).

## 3. Project and File Structure

The project will be contained within the `physical-ai-book` directory. The book's content will be located in the `docs` subdirectory.

### Docusaurus Project Structure
```
physical-ai-book/
├── docs/
│   ├── 00-intro.md
│   ├── 01-ros2/
│   ├── 02-digital-twin/
│   ├── 03-ai-robot-brain/
│   └── 04-vision-language-action/
├── src/
│   ├── css/
│   └── pages/
├── static/
│   └── img/
├── docusaurus.config.js
├── sidebars.js
└── package.json
```

### Content File Structure (within `docs/`)
This structure, as defined in the specification, will be created in Phase 1.

```
docs/
├── 00-intro.md
├── 01-ros2/
│   ├── _category_.json
│   ├── 01-ros-fundamentals.md
│   ├── 02-python-and-ros2.md
│   └── 03-describing-your-robot.md
├── 02-digital-twin/
│   ├── _category_.json
│   ├── 01-intro-to-physics-sim.md
│   ├── 02-building-virtual-worlds.md
│   └── 03-high-fidelity-sim.md
├── 03-ai-robot-brain/
│   ├── _category_.json
│   ├── 01-synthetic-data-gen.md
│   ├── 02-accelerated-perception.md
│   └── 03-autonomous-navigation.md
└── 04-vision-language-action/
    ├── _category_.json
    ├── 01-voice-commands.md
    ├── 02-language-to-action.md
    └── 03-capstone-project.md
```

### Sidebar Configuration (`sidebars.js`)
A `sidebars.js` file will be created to explicitly define the navigation sidebar, ensuring the parts and lessons are ordered correctly.

```javascript
module.exports = {
  bookSidebar: [
    '00-intro',
    {
      type: 'category',
      label: 'Part 1: The Robotic Nervous System (ROS 2)',
      items: [
        '01-ros2/01-ros-fundamentals',
        '01-ros2/02-python-and-ros2',
        '01-ros2/03-describing-your-robot',
      ],
    },
    // ... other parts
  ],
};
```