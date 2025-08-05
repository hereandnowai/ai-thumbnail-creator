# AI Thumbnail Creator by HERE AND NOW AI

![HERE AND NOW AI Logo](https://raw.githubusercontent.com/hereandnowai/images/refs/heads/main/logos/HNAI%20Title%20-Teal%20%26%20Golden%20Logo%20-%20DESIGN%203%20-%20Raj-07.png)

An AI-powered application to help content creators design eye-catching thumbnails for platforms like YouTube, Instagram, and Facebook. The app uses the Google Gemini API to generate images and suggest design elements based on user input.

---

## 📸 App Preview

*(A screenshot of the application interface.)*
![App Screenshot](https://raw.githubusercontent.com/hereandnowai/images/main/misc/ai-thumbnail-creator-screenshot.png)

## 🚀 Key Features

- **🖼️ AI Image Generation**: Creates stunning, high-quality thumbnails from text prompts using Imagen 3.
- **💡 Smart Suggestions**: Provides alternative click-worthy titles and cohesive color palettes using Gemini Flash.
- **✍️ Auto Spell-Check**: Automatically corrects spelling and grammar in your title for a professional look.
- **📐 Platform-Optimized**: Generates thumbnails with the correct aspect ratios for YouTube, Instagram, and Facebook.
- **🖼️ Custom Image Integration**: Allows you to upload your own image to be featured in the thumbnail.
- **💅 Modern & Responsive UI**: A sleek, user-friendly interface built with React and Tailwind CSS.
- **📥 Easy Download**: Download your generated thumbnails in high quality with a single click.

## 🛠️ Tech Stack

- **Frontend**: React, TypeScript, Tailwind CSS
- **AI Model**: Google Gemini (`gemini-2.5-flash` for text & `imagen-3.0-generate-002` for images)
- **API Client**: `@google/genai`
- **Module System**: ES Modules with `importmap` for dependency management.

## ⚙️ How It Works

The application follows a simple yet powerful workflow:

1.  **User Input**: The user provides a video title, a mood/category, and selects a target platform.
2.  **AI Processing**: When "Generate Thumbnail" is clicked:
    a. The title is first sent to the Gemini API for spell-checking.
    b. Using the corrected title, two parallel API calls are made:
        - An image generation request is sent to **Imagen 3** with a detailed prompt including the title, mood, and aspect ratio.
        - A request for design ideas (alternative titles and a color palette) is sent to **Gemini Flash**.
3.  **Display Results**: The generated image is displayed in a preview area that mimics the chosen platform, and the AI suggestions are shown in a dedicated panel.
4.  **Download**: The user can then download the final thumbnail image.

## 🔧 Getting Started

To run this project locally, follow these steps:

### Prerequisites

You need a Google Gemini API key. You can obtain one from [Google AI Studio](https://aistudio.google.com/app/apikey).

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/hereandnowai/ai-thumbnail-creator.git
    cd ai-thumbnail-creator
    ```

2.  **Set up your Environment Variable:**
    This project expects the API key to be available in the environment. For local development, you will need a development server that can handle environment variables. If you are using a tool like `vite`, you can create a `.env` file in the root of the project:

    ```
    API_KEY="YOUR_GEMINI_API_KEY_HERE"
    ```
    
    *Note: The current setup uses a hardcoded check for `process.env.API_KEY`. A local development server is required to inject this variable.*

3.  **Run the application:**
    Since the project uses ES Modules and `importmap`, you can serve the files using any simple local web server.
    
    For example, using the `serve` package:
    ```bash
    npx serve .
    ```
    Then open your browser to the provided local address (e.g., `http://localhost:3000`).

## 🤝 Contributing

Contributions are welcome! If you have suggestions for improvements or want to fix a bug, please feel free to:

1.  Fork the repository.
2.  Create a new branch (`git checkout -b feature/your-feature-name`).
3.  Make your changes.
4.  Commit your changes (`git commit -m 'Add some feature'`).
5.  Push to the branch (`git push origin feature/your-feature-name`).
6.  Open a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 🏢 About HERE AND NOW AI

We are passionate about building innovative AI products.

- **Website**: [hereandnowai.com](https://hereandnowai.com)
- **Blog**: [hereandnowai.com/blog](https://hereandnowai.com/blog)
- **LinkedIn**: [@hereandnowai](https://www.linkedin.com/company/hereandnowai/)
- **GitHub**: [@hereandnowai](https://github.com/hereandnowai)
- **X / Twitter**: [@hereandnow_ai](https://x.com/hereandnow_ai)
