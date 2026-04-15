import { motion } from 'framer-motion';
import ProjectCard from '../components/ProjectCard';
import styles from '../styles/Home.module.css';
import { getProjects } from '../lib/notion';
import { projects as fallbackProjects } from '../data/projects';

export default function Home({ projectsData }) {

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.1
      }
    }
  };

  const headerVariants = {
    hidden: { opacity: 0, y: -50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <div className={styles.container}>
      <motion.header 
        className={styles.header}
        variants={headerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1 
          className={styles.title}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        >
          AI Project Portfolio
        </motion.h1>
        <motion.p 
          className={styles.subtitle}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          Discover innovative artificial intelligence solutions
        </motion.p>
      </motion.header>

      <main className={styles.main}>
        <motion.div
          className={styles.projectsGrid}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {projectsData.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </motion.div>
      </main>

      <motion.footer
        className={styles.footer}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
      >
        <p>&copy; 2024 AI Project Portfolio. All rights reserved.</p>
        <p className={styles.footerSub}>Built with Next.js and Framer Motion</p>
      </motion.footer>
    </div>
  );
}

export async function getStaticProps() {
  try {
    const notionData = await getProjects();
    // 유효한 제목이 있는 프로젝트만 사용
    const projectsData = notionData.filter(p => p.title);
    return {
      props: { projectsData: projectsData.length > 0 ? projectsData : fallbackProjects },
      revalidate: 60, // 60초마다 Notion 데이터 자동 갱신
    };
  } catch (error) {
    console.error('Notion fetch failed, using fallback data:', error);
    return {
      props: { projectsData: fallbackProjects },
      revalidate: 60,
    };
  }
}