class Node{
  constructor(data=null,next=null){

    this.value = data;
    this.next = next;
  }

}


class LinkedList{
  constructor(){
    this.Head = null;
    this.Tail=null;
    this.Size = 0;
  }
  append(value)
  {
    if(this.Head==null)
    {
      this.Head = new Node(value);
      this.Tail=this.Head;
      this.Size+=1;
      return;
      
    }

    this.Tail.next =new Node(value);
    this.Tail = this.Tail.next;

    this.Size+=1;
  }
  prepend(value)
  {
    if(this.Head==null)
    {
      this.Head = new Node(value);
      this.Tail=this.Head;
      this.Size+=1;
      return;
    }
    let nh = new Node(value);
    nh.next = this.Head;
    this.Head = nh;
    this.Size+=1;
  }
  size()
  {
    return this.Size;
  }
  tail()
  {
    if(this.Tail==null)
    {
      return undefined;
    }
    return this.Tail.value;
  }
  head()
  {
    if(this.Head==null)
      return undefined
    return this.Head.value;
  }
  at(index)
    {
    let cnt =0;
    let root = this.Head;
    for (let i =0;  i < index &&  root != null; i++) {
      root=root.next; 
    }
    if(root==null)
      return undefined;
    return root.value;
  }
  pop()
    {
    if(this.Head==null)
      return undefined;
    let val = this.Head.value;
    this.Head = this.Head.next;
    this.Size-=1;
    return val;
  }
  contains(value)
    {
    let s = this.Head;
    while (s !=null) {
      if(s.value==value)
        return true;
      s=s.next;
    }
    return false;
  }
  findIndex(value)
    {
    let s = this.Head;
    let index = 0;
    while (s !=null) {
      if(s.value==value)
        return index;
      s=s.next;
      index++;
    }
    return  -1;

  }
  toString()
  {

    let shape = "";
    if(this.Head==null)
      return '';
    let root = this.Head;
    while (root!=null) {
      shape+=`( ${root.value} ) -> `
      root = root.next;
    }
    shape +=" null"
    return shape;
  }

  print()
  {
    while(this.Head!=null)
    {
      console.log(this.Head.value);
      this.Head = this.Head.next;
    }

  }
  
  
}
const list = new LinkedList();
export default LinkedList;
// Assuming you have instantiated your list, e.g.:
// const list = new LinkedList();
//
//console.log("--- 1. Testing Empty List Behavior ---");
//console.log("size() \t\t\t\t expected: 0 \t\t got:", list.size());
//console.log("head() \t\t\t\t expected: undefined \t got:", list.head());
//console.log("tail() \t\t\t\t expected: undefined \t got:", list.tail());
//console.log("pop() \t\t\t\t expected: undefined \t got:", list.pop());
//console.log("toString() \t\t\t expected: '' \t\t got:", `"${list.toString()}"`);
//
//console.log("\n--- 2. Testing Append and Prepend ---");
//list.append("Node1");
//list.append("Node2");
//list.prepend("Node0");
//// Expected list structure: ( Node0 ) -> ( Node1 ) -> ( Node2 ) -> null
//
//console.log("toString() \t\t\t expected: ( Node0 ) -> ( Node1 ) -> ( Node2 ) -> null");
//console.log("Actually got \t\t\t:", list.toString());
//console.log("size() \t\t\t\t expected: 3 \t\t got:", list.size());
//console.log("head() \t\t\t\t expected: Node0 \t got:", list.head());
//console.log("tail() \t\t\t\t expected: Node2 \t got:", list.tail());
//
//console.log("\n--- 3. Testing at(index) ---");
//console.log("at(0) \t\t\t\t expected: Node0 \t got:", list.at(0));
//console.log("at(1) \t\t\t\t expected: Node1 \t got:", list.at(1));
//console.log("at(2) \t\t\t\t expected: Node2 \t got:", list.at(2));
//console.log("at(3) [out of bounds] \t\t expected: undefined \t got:", list.at(3));
//
//console.log("\n--- 4. Testing contains(value) ---");
//console.log("contains('Node1') \t\t expected: true \t got:", list.contains("Node1"));
//console.log("contains('GhostNode') \t\t expected: false \t got:", list.contains("GhostNode"));
//
//console.log("\n--- 5. Testing findIndex(value) ---");
//console.log("findIndex('Node0') \t\t expected: 0 \t\t got:", list.findIndex("Node0"));
//console.log("findIndex('Node2') \t\t expected: 2 \t\t got:", list.findIndex("Node2"));
//console.log("findIndex('GhostNode') \t\t expected: -1 \t\t got:", list.findIndex("GhostNode"));
//
//// Adding a duplicate to ensure findIndex returns the *first* matching index
//list.append("Node1"); 
//console.log("findIndex('Node1') [duplicate] \t expected: 1 \t\t got:", list.findIndex("Node1"));
//
//console.log("\n--- 6. Testing pop() (Removing Head) ---");
//// Current list structure: ( Node0 ) -> ( Node1 ) -> ( Node2 ) -> ( Node1 ) -> null
//console.log("pop() \t\t\t\t expected: Node0 \t got:", list.pop()); 
//console.log("toString() after pop() \t\t expected: ( Node1 ) -> ( Node2 ) -> ( Node1 ) -> null");
//console.log("Actually got \t\t\t:", list.toString());
//console.log("size() after pop() \t\t expected: 3 \t\t got:", list.size());
//console.log("head() after pop() \t\t expected: Node1 \t got:", list.head());
