import { _decorator, Component, Node } from 'cc';
const { ccclass, property } = _decorator;

/**
 * 主角人物设定代码
 * 
 */
@ccclass('MainCharacter')
export class MainCharacter extends Component {

    @property({type: Node})
    private maincharacter: Node;
    
    start() {
        console.log(this.maincharacter)
    }

    update(deltaTime: number) {
    }
}


