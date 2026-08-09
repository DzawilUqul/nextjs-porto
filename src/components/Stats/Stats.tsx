import Marquee from "react-fast-marquee";
import Image from 'next/image';

const Skills = () => {
  const skills = [
    { name: 'Python', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
    { name: 'TypeScript', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg' },
    { name: 'JavaScript', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
    { name: 'TensorFlow', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tensorflow/tensorflow-original.svg' },
    { name: 'Keras', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/keras/keras-original.svg' },
    { name: 'OpenCV', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/opencv/opencv-original.svg' },
    { name: 'ONNX', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/onnx/onnx-original.svg' },
    { name: 'CUDA', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cuda/cuda-original.svg' },
    { name: 'Pandas', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pandas/pandas-original.svg' },
    { name: 'NumPy', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/numpy/numpy-original.svg' },
    { name: 'scikit-learn', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/scikitlearn/scikitlearn-original.svg' },
    { name: 'SQL', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg' },
    { name: 'Streamlit', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/streamlit/streamlit-original.svg' },
    { name: 'FastAPI', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg' },
    { name: 'React', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
    { name: 'Next.js', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original-wordmark.svg' },
    { name: 'Git', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg' },
  ];

  return (
    <div className="flex justify-center lg:justify-normal mx-auto lg:mx-0 gap-0 lg:gap-0 w-4/6 max-sm:w-full overflow-hidden">
      <Marquee speed={30} play={true} pauseOnHover>
        {skills.map((skill, index) => (
          <div key={index} className="mx-4">
            <Image
              width={46}
              height={46}
              alt={skill.name}
              src={skill.src}
              className="w-12 h-12"
            />
          </div>
        ))}
      </Marquee>
    </div>
  );
};

export default Skills;