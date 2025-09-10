export const menuData = JSON.parse(JSON.stringify({
    "id": 1,
    "name": "Menu",
    "type": "folder",
    "children": [
        {
            "id": 2,
            "name": "Movies",
            "type": "folder",
            "children": [
                {
                    "id": 3,
                    "name": "Inception.mp4",
                    "type": "file",
                    "content": "Video content or metadata for Inception movie."
                },
                {
                    "id": 4,
                    "name": "The Dark Knight.mp4",
                    "type": "file",
                    "content": "Video content or metadata for The Dark Knight movie."
                },
                {
                    "id": 5,
                    "name": "Sci-Fi",
                    "type": "folder",
                    "children": [
                        {
                            "id": 6,
                            "name": "Blade Runner 2049.mp4",
                            "type": "file",
                            "content": "Video content or metadata for Blade Runner 2049 movie."
                        },
                        {
                            "id": 7,
                            "name": "The Matrix.mp4",
                            "type": "file",
                            "content": "Video content or metadata for The Matrix movie."
                        }
                    ]
                }
            ]
        },
        {
            "id": 8,
            "name": "Books",
            "type": "folder",
            "children": [
                {
                    "id": 9,
                    "name": "To Kill a Mockingbird.pdf",
                    "type": "file",
                    "content": "Content of To Kill a Mockingbird book."
                },
                {
                    "id": 10,
                    "name": "1984.pdf",
                    "type": "file",
                    "content": "Content of 1984 book."
                },
                {
                    "id": 11,
                    "name": "Fiction",
                    "type": "folder",
                    "children": [
                        {
                            "id": 12,
                            "name": "The Catcher in the Rye.pdf",
                            "type": "file",
                            "content": "Content of The Catcher in the Rye book."
                        },
                        {
                            "id": 13,
                            "name": "Brave New World.pdf",
                            "type": "file",
                            "content": "Content of Brave New World book."
                        }
                    ]
                }
            ]
        },
        {
            "id": 14,
            "name": "Music",
            "type": "folder",
            "children": [
                {
                    "id": 15,
                    "name": "Bohemian Rhapsody.mp3",
                    "type": "file",
                    "content": "Audio content or metadata for Bohemian Rhapsody song."
                },
                {
                    "id": 16,
                    "name": "Imagine.mp3",
                    "type": "file",
                    "content": "Audio content or metadata for Imagine song."
                },
                {
                    "id": 17,
                    "name": "Rock",
                    "type": "folder",
                    "children": [
                        {
                            "id": 18,
                            "name": "Stairway to Heaven.mp3",
                            "type": "file",
                            "content": "Audio content or metadata for Stairway to Heaven song."
                        },
                        {
                            "id": 19,
                            "name": "Hotel California.mp3",
                            "type": "file",
                            "content": "Audio content or metadata for Hotel California song."
                        }
                    ]
                }
            ]
        },
        {
            "id": 20,
            "name": "Projects",
            "type": "folder",
            "children": [
                {
                    "id": 21,
                    "name": "WebApp",
                    "type": "folder",
                    "children": [
                        {
                            "id": 22,
                            "name": "index.html",
                            "type": "file",
                            "content": "\u003C!DOCTYPE html\u003E\u003Chtml\u003E\u003Chead\u003E\u003Ctitle\u003EWebApp\u003C/title\u003E\u003C/head\u003E\u003Cbody\u003E\u003Ch1\u003EHello, World!\u003C/h1\u003E\u003C/body\u003E\u003C/html\u003E"
                        },
                        {
                            "id": 23,
                            "name": "app.js",
                            "type": "file",
                            "content": "console.log('WebApp JavaScript code');"
                        }
                    ]
                },
                {
                    "id": 24,
                    "name": "MachineLearning",
                    "type": "folder",
                    "children": [
                        {
                            "id": 25,
                            "name": "model.py",
                            "type": "file",
                            "content": "import numpy as np\nprint('Machine learning model code')"
                        },
                        {
                            "id": 26,
                            "name": "data.csv",
                            "type": "file",
                            "content": "id,name,value\n1,Sample 1,10\n2,Sample 2,15"
                        }
                    ]
                }
            ]
        }
    ]
}));
