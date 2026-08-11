<script>
	export default {
		onLaunch: function() {
			console.log('App Launch')
		},
		onShow: function() {
			console.log('App Show')
		},
		onHide: function() {
			console.log('App Hide')
		}
	}
</script>

<style>
	/* 每个页面公共css */

	/* 全局 border-box - mini-program 中 box-sizing 不可继承 */
	view, text, input, textarea, button, scroll-view, image, navigator,
	view::before, view::after {
		box-sizing: border-box;
	}

	page {
		/* Neo-brutalism 色彩 */
		--nb-bg: #FFFDF7;
		--nb-black: #1A1A1A;
		--nb-yellow: #FFD700;
		--nb-yellow-light: #FFF3B0;
		--nb-pink: #FF6B9D;
		--nb-pink-light: #FFD4E2;
		--nb-blue: #4ECDC4;
		--nb-blue-light: #C2F0ED;
		--nb-green: #7BC67E;
		--nb-green-light: #D4EDD5;
		--nb-purple: #B388FF;
		--nb-purple-light: #E8DEFF;
		--nb-orange: #FF8A65;
		--nb-orange-light: #FFD8CB;

		/* 边框和阴影 */
		--nb-border: 3px solid var(--nb-black);
		--nb-shadow: 5px 5px 0 var(--nb-black);
		--nb-shadow-sm: 3px 3px 0 var(--nb-black);

		/* 间距 */
		--nb-gap: 12px;
		--nb-radius: 0px;

		margin: 0;
		padding: 0;
		background-color: var(--nb-bg);
		font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
		color: var(--nb-black);
		box-sizing: border-box;
	}

	/* Neo-brutalism 按钮基础 */
	.nb-btn {
		font-weight: 800;
		border: var(--nb-border);
		box-shadow: var(--nb-shadow-sm);
		background: #fff;
		color: var(--nb-black);
		padding: 8px 16px;
		font-size: 14px;
		text-transform: uppercase;
		letter-spacing: 0.5px;
		transition: all 0.1s ease;
	}

	.nb-btn:active {
		transform: translate(3px, 3px);
		box-shadow: 0px 0px 0 var(--nb-black);
	}

	/* 可点击卡片的通用反馈 */
	.nb-card {
		border: var(--nb-border);
		box-shadow: var(--nb-shadow);
		background: #fff;
	}

	.nb-card:active {
		transform: translate(3px, 3px);
		box-shadow: 0px 0px 0 var(--nb-black);
	}
</style>
