document.addEventListener('DOMContentLoaded', function() {
    // 获取DOM元素
    const imgParams = {
        element: document.getElementById('targetImage'),
        wrapper: document.getElementById('imageWrapper'),
        loading: document.getElementById('loading'),
        errorMsg: document.getElementById('errorMsg')
    };

    // 如果找不到元素，直接返回
    if (!imgParams.element) return;

    /**
     * 图片加载成功的处理
     */
    function handleImageLoad() {
        console.log('Image loaded successfully');
        
        // 隐藏 loading
        if (imgParams.loading) {
            imgParams.loading.style.display = 'none';
        }
        
        // 显示图片 (移除 hidden class)
        imgParams.element.classList.remove('hidden');
    }

    /**
     * 图片加载失败的处理
     */
    function handleImageError() {
        console.error('Image failed to load');
        
        // 隐藏 loading
        if (imgParams.loading) {
            imgParams.loading.style.display = 'none';
        }
        
        // 隐藏图片
        imgParams.element.style.display = 'none';
        
        // 显示错误信息
        if (imgParams.errorMsg) {
            imgParams.errorMsg.classList.add('visible');
            imgParams.errorMsg.style.display = 'block';
        }
    }

    // 绑定事件
    if (imgParams.element.complete) {
        // 如果脚本运行时图片已经加载完成（缓存情况）
        handleImageLoad();
    } else {
        imgParams.element.addEventListener('load', handleImageLoad);
        imgParams.element.addEventListener('error', handleImageError);
    }
    
    // 可选：实现简单的双击放大/缩小功能
    let isZoomed = false;
    imgParams.element.addEventListener('dblclick', function() {
        if (window.innerWidth > 800) return; // 大屏通常不需要这个简单的点击放大

        if (!isZoomed) {
            // 放大：设置 scale 并增加滚动区域
            imgParams.element.style.transform = 'scale(1.5)';
            imgParams.element.style.transformOrigin = 'center center';
            imgParams.element.style.transition = 'transform 0.3s ease';
            isZoomed = true;
        } else {
            // 还原
            imgParams.element.style.transform = 'scale(1)';
            isZoomed = false;
        }
    });
});
