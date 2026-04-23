// 简历数据 - 在这里修改你的个人信息
const resumeData = {
    // 基本信息
    profile: {
        name: "张明",
        title: "前端开发工程师",
        email: "zhangming@example.com",
        phone: "138****1234",
        birthday: "1995年6月15日",
        location: "上海市浦东新区",
        avatar: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20headshot%20of%20a%20tech%20professional%2C%20clean%20background%2C%20neutral%20expression&image_size=square"
    },

    // 个人简介
    summary: "专注于现代Web技术，拥有5年前端开发经验，擅长React、Vue等前端框架，热爱构建用户友好的界面和体验。",

    // 关于我
    about: {
        selfEvaluation: "我是一名充满激情的前端开发工程师，致力于创建美观、高效的Web应用。我拥有扎实的前端技术基础，包括HTML、CSS、JavaScript以及现代前端框架如React和Vue。",
        mbti: "ENFJ",
        zodiac: "双子座"
    },

    // 校园经历
    campusExperiences: [
        {
            id: 1,
            title: "计算机协会副会长",
            period: "2014年9月 - 2017年6月",
            description: "组织技术分享会，带领社团成员完成多个校园网站项目。",
            image: ""
        }
    ],

    // 竞赛经历
    competitionExperiences: [
        {
            id: 1,
            title: "全国大学生程序设计竞赛",
            period: "2018年",
            description: "获得省级二等奖",
            image: ""
        }
    ],

    // 实习经历
    internshipExperiences: [
        {
            id: 1,
            company: "某互联网公司",
            position: "前端开发实习生",
            period: "2019年6月 - 2019年9月",
            description: "参与公司官网和后台管理系统的开发。",
            image: ""
        }
    ],

    // 技能
    skills: [
        {
            id: 1,
            name: "HTML/CSS",
            level: 95,
            description: "精通响应式布局、CSS3动画、Flexbox、Grid等"
        },
        {
            id: 2,
            name: "JavaScript",
            level: 90,
            description: "熟悉ES6+、TypeScript、函数式编程"
        },
        {
            id: 3,
            name: "React",
            level: 88,
            description: "熟练使用React生态，包括Redux、Next.js"
        },
        {
            id: 4,
            name: "Vue",
            level: 85,
            description: "掌握Vue2/Vue3、Vuex、Pinia"
        }
    ],

    // 作品集
    projects: [
        {
            id: 1,
            title: "电商网站",
            type: "link",
            content: "https://example.com/shop",
            description: "使用React开发的全栈电商平台"
        },
        {
            id: 2,
            title: "后台管理系统",
            type: "image",
            content: "",
            description: "Vue3 + Element Plus 管理系统"
        }
    ],

    // 教育背景
    education: {
        school: "XX大学",
        major: "计算机科学与技术",
        degree: "本科",
        period: "2014年9月 - 2018年6月"
    }
};

// 导出数据
if (typeof module !== 'undefined' && module.exports) {
    module.exports = resumeData;
}
